import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { spawnSync } from "node:child_process";
import { problemMetaSchema } from "../lib/problem-schema";

type Meta = {
  slug: string;
  fn: { ts: string; py: string };
  kind: "function" | "class";
  inputs: Array<"raw" | "list" | "tree" | "cycleList" | "treeNode">;
  output: "raw" | "list" | "tree" | "treeNode";
  compare: "exact" | "unordered";
};

class ListNode {
  constructor(public val = 0, public next: ListNode | null = null) {}
}
class TreeNode {
  constructor(public val = 0, public left: TreeNode | null = null, public right: TreeNode | null = null) {}
}

function decodeList(values: number[]): ListNode | null {
  return values.reduceRight<ListNode | null>((next, val) => new ListNode(val, next), null);
}
function encodeList(node: ListNode | null): number[] {
  const values: number[] = [];
  while (node) { values.push(node.val); node = node.next; }
  return values;
}
function decodeTree(values: unknown[]): TreeNode | null {
  if (!values.length) return null;
  const root = new TreeNode(values[0] as number);
  const queue: TreeNode[] = [root];
  let i = 1;
  while (i < values.length) {
    const node = queue.shift()!;
    for (const side of ["left", "right"] as const) {
      if (i < values.length && values[i] !== null) {
        node[side] = new TreeNode(values[i] as number);
        queue.push(node[side]!);
      }
      i++;
    }
  }
  return root;
}
function encodeTree(root: TreeNode | null): unknown[] {
  const values: unknown[] = [];
  const queue: Array<TreeNode | null> = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node) { values.push(node.val); queue.push(node.left, node.right); }
    else values.push(null);
  }
  while (values.at(-1) === null) values.pop();
  return values;
}

function decodeCyclicList(value: unknown): ListNode | null {
  const { values, position } = value as { values: number[]; position: number | null };
  const nodes = values.map((entry) => new ListNode(entry));
  nodes.forEach((node, index) => { node.next = nodes[index + 1] || null; });
  if (position !== null && position >= 0 && position < nodes.length) {
    nodes[nodes.length - 1].next = nodes[position];
  }
  return nodes[0] || null;
}

function findTreeNode(root: TreeNode | null, value: unknown): TreeNode | null {
  const queue = root ? [root] : [];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node.val === value) return node;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return null;
}

const dec: Record<Meta["inputs"][number], (v: unknown) => unknown> = {
  raw: (v) => v,
  list: (v) => decodeList(v as number[]),
  tree: (v) => decodeTree(v as unknown[]),
  cycleList: decodeCyclicList,
  treeNode: (v) => v,
};
const enc: Record<Meta["output"], (v: unknown) => unknown> = {
  raw: (v) => v,
  list: (v) => encodeList(v as ListNode | null),
  tree: (v) => encodeTree(v as TreeNode | null),
  treeNode: (v) => (v as TreeNode | null)?.val ?? null,
};

const base = path.join(process.cwd(), "content", "problems");
let failed = false;
for (const slug of fs.readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)) {
  const dir = path.join(base, slug);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8")) as Meta;
  problemMetaSchema.parse(JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8")));
  const tests = JSON.parse(fs.readFileSync(path.join(dir, "tests.json"), "utf8")) as Array<{ args: unknown[]; want: unknown; ops?: string[]; badVersion?: number }>;

  const tsSource = fs.readFileSync(path.join(dir, "solution.ts"), "utf8").replace(/^export\s+/, "");
  const transpiled = ts.transpileModule(tsSource, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  const sandbox: {
    ListNode: typeof ListNode;
    TreeNode: typeof TreeNode;
    console: Console;
    isBadVersion: (version: number) => boolean;
  } = { ListNode, TreeNode, console, isBadVersion: () => false };
  const context = vm.createContext(sandbox);
  vm.runInContext(transpiled + `\n;globalThis.__answer = ${meta.kind === "class" ? meta.fn.ts : meta.fn.ts};`, context);
  const callable = context.__answer as (...args: unknown[]) => unknown;
  for (const test of tests) {
    sandbox.isBadVersion = (version: number) => version >= (test.badVersion ?? Infinity);
    let got: unknown;
    if (meta.kind === "class") {
      const object = new (callable as unknown as new (...args: unknown[]) => Record<string, (...args: unknown[]) => unknown>)(...(test.args[0] as unknown[]));
      const values: unknown[] = [null];
      test.ops?.slice(1).forEach((op, i) => {
        const value = object[op](...(test.args[i + 1] as unknown[]));
        values.push(value === undefined ? null : value);
      });
      got = values;
    } else {
      const args: unknown[] = [];
      test.args.forEach((arg, i) => {
        const codec = meta.inputs[i];
        args.push(codec === "treeNode"
          ? findTreeNode(args[0] as TreeNode | null, arg)
          : dec[codec](JSON.parse(JSON.stringify(arg))));
      });
      got = enc[meta.output](callable(...args));
    }
    const normalizedGot = meta.compare === "unordered" && Array.isArray(got) ? [...got].sort() : got;
    const normalizedWant = meta.compare === "unordered" && Array.isArray(test.want) ? [...test.want].sort() : test.want;
    if (JSON.stringify(normalizedGot) !== JSON.stringify(normalizedWant)) {
      console.error(`FAIL TypeScript ${slug}: got ${JSON.stringify(got)}, want ${JSON.stringify(test.want)}`);
      failed = true;
    }
  }

  const pythonHarness = `
import json, sys, copy
from collections import deque
class ListNode:
    def __init__(s,val=0,next=None): s.val,s.next=val,next
class TreeNode:
    def __init__(s,val=0,left=None,right=None): s.val,s.left,s.right=val,left,right
def dl(a):
    n=None
    for v in reversed(a): n=ListNode(v,n)
    return n
def dcycle(data):
    values=data['values']; position=data['position']
    nodes=[ListNode(v) for v in values]
    for i in range(len(nodes)-1): nodes[i].next=nodes[i+1]
    if position is not None and 0 <= position < len(nodes): nodes[-1].next=nodes[position]
    return nodes[0] if nodes else None
def el(n):
    o=[]
    while n: o.append(n.val); n=n.next
    return o
def dt(a):
    if not a: return None
    r=TreeNode(a[0]); q=deque([r]); i=1
    while i<len(a):
        n=q.popleft()
        for s in ('left','right'):
            if i<len(a) and a[i] is not None:
                setattr(n,s,TreeNode(a[i]))
                q.append(getattr(n,s))
            i+=1
    return r
def et(r):
    o=[]; q=deque([r])
    while q:
        n=q.popleft()
        if n: o.append(n.val); q += [n.left,n.right]
        else: o.append(None)
    while o and o[-1] is None: o.pop()
    return o
def find_tree_node(root,value):
    q=deque([root] if root else [])
    while q:
        node=q.popleft()
        if node.val==value: return node
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    return None
dec={'raw':lambda x:x,'list':dl,'tree':dt,'cycleList':dcycle,'treeNode':lambda x:x}
enc={'raw':lambda x:x,'list':el,'tree':et,'treeNode':lambda node: None if node is None else node.val}
meta=json.loads(sys.argv[1]); tests=json.loads(sys.argv[2])
source=open(sys.argv[3]).read()
g={'ListNode':ListNode,'TreeNode':TreeNode}
exec(source,g)
f=g[meta['fn']['py']]
for t in tests:
    g['isBadVersion']=lambda version, bad=t.get('badVersion', float('inf')): version >= bad
    if meta['kind']=='class':
        o=f(*t['args'][0]); got=[None]
        for op,a in zip(t['ops'][1:],t['args'][1:]):
            value=getattr(o,op)(*a); got.append(None if value is None else value)
    else:
        args=[]
        for i,a in enumerate(t['args']):
            codec=meta['inputs'][i]
            args.append(find_tree_node(args[0],a) if codec=='treeNode' else dec[codec](copy.deepcopy(a)))
        got=enc[meta['output']](f(*args))
    want=t['want']
    if meta['compare']=='unordered':
        got=sorted(got); want=sorted(want)
    if got!=want:
        print(json.dumps({'got':got,'want':want}))
        sys.exit(1)
`;
  const py = spawnSync("python3", ["-c", pythonHarness,
    JSON.stringify(meta), JSON.stringify(tests), path.join(dir, "solution.py")],
  { encoding: "utf8" });
  if (py.status !== 0) {
    console.error(`FAIL Python ${slug}: ${py.stdout || py.stderr}`);
    failed = true;
  } else {
    console.log(`PASS ${slug}: TypeScript and Python`);
  }
}
if (failed) process.exit(1);
