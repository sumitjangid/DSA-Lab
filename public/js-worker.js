importScripts("/typescript.js");

class ListNode {
  constructor(val = 0, next = null) { this.val = val; this.next = next; }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

function decodeList(values) {
  return values.reduceRight((next, val) => new ListNode(val, next), null);
}

function encodeList(node) {
  const values = [];
  while (node && values.length < 100000) {
    values.push(node.val);
    node = node.next;
  }
  return values;
}

function decodeTree(values) {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let index = 1;
  while (index < values.length) {
    const node = queue.shift();
    if (!node) break;
    for (const side of ["left", "right"]) {
      if (index < values.length && values[index] !== null) {
        const child = new TreeNode(values[index]);
        node[side] = child;
        queue.push(child);
      }
      index++;
    }
  }
  return root;
}

function encodeTree(root) {
  const values = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node) {
      values.push(node.val);
      queue.push(node.left, node.right);
    } else {
      values.push(null);
    }
  }
  while (values.at(-1) === null) values.pop();
  return values;
}

function decodeCyclicList({ values, position }) {
  const nodes = values.map((value) => new ListNode(value));
  nodes.forEach((node, index) => {
    node.next = nodes[index + 1] || null;
  });
  if (position !== null && position >= 0 && position < nodes.length) {
    nodes[nodes.length - 1].next = nodes[position];
  }
  return nodes[0] || null;
}

function findTreeNode(root, value) {
  const queue = root ? [root] : [];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node.val === value) return node;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return null;
}

const decoders = {
  raw: (value) => value,
  list: decodeList,
  tree: decodeTree,
  cycleList: decodeCyclicList,
  treeNode: (value) => value,
};
const encoders = {
  raw: (value) => value,
  list: encodeList,
  tree: encodeTree,
  treeNode: (node) => node === null ? null : node.val,
};

onmessage = ({ data }) => {
  try {
    let code = data.code;
    if (data.lang === "ts") {
      code = ts.transpileModule(code, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, strict: false },
      }).outputText;
    }

    const results = data.p.tests.map((test) => {
      const isBadVersion = (version) => version >= (test.badVersion ?? Infinity);
      const callable = new Function(
        "ListNode",
        "TreeNode",
        "isBadVersion",
        `${code}\nreturn ${data.p.fn.ts};`,
      )(ListNode, TreeNode, isBadVersion);
      let got;
      if (data.p.kind === "class") {
        const object = new callable(...test.args[0]);
        const values = [null];
        test.ops.slice(1).forEach((op, index) => {
          const value = object[op](...test.args[index + 1]);
          values.push(value === undefined ? null : value);
        });
        got = values;
      } else {
        const args = [];
        test.args.forEach((arg, index) => {
          const codec = data.p.in[index];
          args.push(codec === "treeNode"
            ? findTreeNode(args[0], arg)
            : decoders[codec](structuredClone(arg)));
        });
        got = encoders[data.p.out](callable(...args));
      }
      const normalizedGot = data.p.cmp === "unordered" && Array.isArray(got)
        ? [...got].sort() : got;
      const normalizedWant = data.p.cmp === "unordered" && Array.isArray(test.want)
        ? [...test.want].sort() : test.want;
      return {
        pass: JSON.stringify(normalizedGot) === JSON.stringify(normalizedWant),
        got,
      };
    });
    postMessage({ results });
  } catch (error) {
    postMessage({ error: String(error) });
  }
};
