import * as ts from "typescript";

type WorkerProblem = {
  fn: { ts: string; py: string };
  kind: "function" | "class";
  in: Array<"raw" | "list" | "tree" | "cycleList" | "treeNode">;
  out: "raw" | "list" | "tree" | "treeNode";
  cmp: "exact" | "unordered" | "nested";
  tests: Array<{ args: unknown[]; want: unknown; ops?: string[]; badVersion?: number }>;
};

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) { this.val = val; this.next = next; }
}

class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

function decodeList(values: number[]): ListNode | null {
  return values.reduceRight<ListNode | null>((next, val) => new ListNode(val, next), null);
}
function encodeList(node: ListNode | null): number[] {
  const values: number[] = [];
  while (node && values.length < 100000) { values.push(node.val); node = node.next; }
  return values;
}
function decodeTree(values: unknown[]): TreeNode | null {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0] as number);
  const queue: TreeNode[] = [root];
  let index = 1;
  while (index < values.length) {
    const node = queue.shift();
    if (!node) break;
    for (const side of ["left", "right"] as const) {
      if (index < values.length && values[index] !== null) {
        const child = new TreeNode(values[index] as number);
        node[side] = child;
        queue.push(child);
      }
      index++;
    }
  }
  return root;
}
function encodeTree(root: TreeNode | null): unknown[] {
  const values: unknown[] = [];
  const queue: Array<TreeNode | null> = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node) {
      values.push(node.val);
      queue.push(node.left, node.right);
    } else values.push(null);
  }
  while (values.at(-1) === null) values.pop();
  return values;
}

function decodeCyclicList(value: unknown): ListNode | null {
  const { values, position } = value as { values: number[]; position: number | null };
  const nodes = values.map((entry) => new ListNode(entry));
  nodes.forEach((node, index) => {
    node.next = nodes[index + 1] || null;
  });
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

type InputCodec = WorkerProblem["in"][number];
type OutputCodec = WorkerProblem["out"];

const decoders: Record<InputCodec, (value: unknown) => unknown> = {
  raw: (x) => x,
  list: (x) => decodeList(x as number[]),
  tree: (x) => decodeTree(x as unknown[]),
  cycleList: decodeCyclicList,
  treeNode: (x) => x,
};
const encoders: Record<OutputCodec, (value: unknown) => unknown> = {
  raw: (x) => x,
  list: (x) => encodeList(x as ListNode | null),
  tree: (x) => encodeTree(x as TreeNode | null),
  treeNode: (x) => (x as TreeNode | null)?.val ?? null,
};

self.onmessage = ({ data }: MessageEvent<{ code: string; lang: "ts" | "js"; p: WorkerProblem }>) => {
  try {
    let code = data.code;
    if (data.lang === "ts") {
      const diagnostics = ts.transpileModule(code, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, strict: true },
        reportDiagnostics: true,
      }).diagnostics || [];
      const diagnosticsText = diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n")).join("\n");
      if (diagnosticsText) {
        self.postMessage({ error: `TypeScript error:\n${diagnosticsText}` });
        return;
      }
      code = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
    }

    const results = data.p.tests.map((test) => {
      const isBadVersion = (version: number) => version >= (test.badVersion ?? Infinity);
      const factory = new Function("ListNode", "TreeNode", "isBadVersion", `${code}\n; return ${data.p.fn.ts};`);
      const callable = factory(ListNode, TreeNode, isBadVersion);
      let got: unknown;
      if (data.p.kind === "class") {
        const object = new callable(...(test.args[0] as unknown[]));
        const values: unknown[] = [null];
        test.ops?.slice(1).forEach((op, index) => {
          const value = object[op](...(test.args[index + 1] as unknown[]));
          values.push(value === undefined ? null : value);
        });
        got = values;
      } else {
        const args: unknown[] = [];
        test.args.forEach((arg, index) => {
          const codec = data.p.in[index];
          args.push(codec === "treeNode"
            ? findTreeNode(args[0] as TreeNode | null, arg)
            : decoders[codec](structuredClone(arg)));
        });
        got = encoders[data.p.out](callable(...args));
      }
      const normalizedGot = data.p.cmp === "unordered" && Array.isArray(got) ? [...got].sort() : got;
      const normalizedWant = data.p.cmp === "unordered" && Array.isArray(test.want) ? [...test.want].sort() : test.want;
      return { pass: JSON.stringify(normalizedGot) === JSON.stringify(normalizedWant), got };
    });
    self.postMessage({ results });
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
