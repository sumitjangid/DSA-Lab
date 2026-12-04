import { loadPyodide } from "pyodide";

type WorkerProblem = {
  fn: { py: string };
  kind: "function" | "class";
  in: string[];
  out: string;
  cmp: "exact" | "unordered";
  tests: Array<{ args: unknown[]; want: unknown; ops?: string[]; badVersion?: number }>;
};

self.onmessage = async ({ data }: MessageEvent<{ code: string; p: WorkerProblem }>) => {
  try {
    const pyodide = await loadPyodide({ indexURL: "/pyodide/" });
    pyodide.globals.set("runner_code", data.code);
    pyodide.globals.set("runner_problem", JSON.stringify(data.p));
    const resultJson = await pyodide.runPythonAsync(`
import json, copy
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
    while n and len(o)<100000: o.append(n.val); n=n.next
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
p=json.loads(runner_problem)
g={'ListNode':ListNode,'TreeNode':TreeNode}
exec(runner_code,g)
f=g[p['fn']['py']]
out=[]
for t in p['tests']:
    g['isBadVersion']=lambda version, bad=t.get('badVersion', float('inf')): version >= bad
    if p.get('kind')=='class':
        o=f(*t['args'][0])
        got=[None]
        for op,a in zip(t['ops'][1:],t['args'][1:]):
            value=getattr(o,op)(*a)
            got.append(None if value is None else value)
    else:
        args=[]
        for i,a in enumerate(t['args']):
            codec=p['in'][i]
            args.append(find_tree_node(args[0],a) if codec=='treeNode' else dec[codec](copy.deepcopy(a)))
        got=enc[p['out']](f(*args))
    want=t['want']
    if p.get('cmp')=='unordered':
        got=sorted(got); want=sorted(want)
    out.append({'pass':got==want,'got':got})
json.dumps(out)
`);
    self.postMessage({ results: JSON.parse(resultJson) });
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
