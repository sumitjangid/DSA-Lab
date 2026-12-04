O(better): build plan

An unofficial practice app for the Grind 75 list, in TypeScript, JavaScript and Python, with interview-style explanations and Big O refactoring.

Read BUILD_PLAN.md fully. Build Phase 1 only. Follow the legal rules in section 2 exactly. After each task, run its checks and show me the result. Explain the code you wrote file by file in plain language: what it does, why it is written that way, and what could go wrong. Stop at the end of the phase.

1. Decisions
Topic	Decision
Audience	Public to view, no login
Progress	Saved in the visitor's browser
First release	5 complete problems: Two Sum, Valid Parentheses, Reverse Linked List, Invert Binary Tree, LRU Cache
AI features	Phase 4 only
Theme	Light and dark, dark by default
Name	"O(better)" (check availability)
Money	Free and non-commercial
2. Legal and credit rules (mandatory)
Credit the list: "Grind 75 list curated by Yangshun Tay, Tech Interview Handbook", linking to https://www.techinterviewhandbook.org/grind75/ and https://github.com/yangshun/tech-interview-handbook.
The repository is listed as MIT. The website says "All rights reserved". Do not copy website text or design. If any repository file or data is copied, include its license and copyright notice.
Do not copy, paraphrase closely or scrape LeetCode statements, examples, constraints, editorials or tests. Write original summaries, examples, solutions and tests. Link to the original problem.
Do not use LeetCode logos. Do not imply affiliation. LeetCode's terms restrict direct competition: keep this a free study companion and get legal advice before charging.
Create THIRD_PARTY_NOTICES.md. Verify each license from the installed package, including fonts.
Add a LICENSE file for your own code (your choice, for example MIT).
Do not put any personal contact details (name, email, phone) on the credits or legal page.
AI-drafted content must be reviewed by a person before publishing.
These rules lower risk. They are not legal advice.
Credits page text
Question list: The Grind 75 list and its study order come from Yangshun Tay's Grind 75, part of the Tech Interview Handbook.
Problems: Summaries, explanations, solutions and test cases are written for this project. Original problem statements are not copied; each problem links to LeetCode.
Open-source software: Next.js (MIT), Monaco Editor (MIT), Pyodide (MPL 2.0), TypeScript (Apache 2.0). Add the rest from the notices file.
Trademarks: LeetCode is a trademark of its owner. O(better) is an independent, non-commercial study project, not affiliated with or endorsed by LeetCode, Tech Interview Handbook or Vercel.
Your data: Code and progress stay in your browser. The hosting provider may keep standard server logs.
3. Stack and setup
Next.js (latest stable, App Router, TypeScript) from create-next-app
Tailwind CSS, next-themes for theming, motion for animation
@monaco-editor/react for the editor
typescript for converting TS in the browser, Pyodide for Python
zod to validate problem files, Vitest and Playwright for tests
Hosting: Vercel Hobby (personal, non-commercial use)

.devcontainer/devcontainer.json:

json
{
  "image": "mcr.microsoft.com/devcontainers/typescript-node:22",
  "features": { "ghcr.io/devcontainers/features/python:1": {} },
  "forwardPorts": [3000]
}
bash
npx create-next-app@latest . --ts --tailwind --eslint --app
npm i @monaco-editor/react next-themes motion zod typescript
npm i -D vitest @playwright/test
npx playwright install --with-deps chromium

If create-next-app refuses because the folder is not empty, create the app in a temporary folder and move it in. Check current documentation for Next.js and Pyodide before coding; versions change.

4. Folder structure
app/
  page.tsx                 study plan
  problems/[slug]/page.tsx practice screen
  credits/page.tsx
components/                Editor, TestResults, ExplainTabs, ThemeToggle, ProgressRing, SpeedChart
content/problems/<slug>/
  meta.json                title, week, difficulty, link, function names, comparison mode
  tests.json
  explain.md
  solution.ts  solution.py  brute.ts  brute.py
lib/runner/
  js.worker.ts  py.worker.ts  codecs.ts  compare.ts  run.ts
lib/progress.ts            localStorage, wrapped in try/catch
scripts/verify-content.ts  runs every solution against its tests
5. Data format

meta.json:

json
{
  "slug": "two-sum",
  "title": "Two Sum",
  "week": 1,
  "difficulty": "Easy",
  "source": "https://leetcode.com/problems/two-sum/",
  "fn": { "ts": "twoSum", "py": "two_sum" },
  "kind": "function",
  "inputs": ["raw", "raw"],
  "output": "raw",
  "compare": "unordered",
  "complexity": {
    "brute": { "time": "O(n^2)", "space": "O(1)" },
    "optimal": { "time": "O(n) average", "space": "O(n)" }
  }
}

tests.json:

json
[
  { "args": [[2,7,11,15], 9], "want": [0,1] },
  { "args": [[3,2,4], 6], "want": [1,2] },
  { "args": [[3,3], 6], "want": [0,1] }
]
6. Explanation standard (longer, for every problem)

Each explain.md must have these sections. Aim for 500 to 900 words.

In plain words: an original summary with your own example.
Clarifying questions: 3 to 5, each with why the answer matters.
Brute force: how to say it aloud, the code, why it is slow.
The insight: which repeated work can be removed and what data structure removes it.
Optimal solution: TypeScript, JavaScript and Python, with comments on the important lines.
Line-by-line walkthrough: what each block does and why that order matters.
Dry run: a table of variable values for one example.
Complexity: time and space for each version, with the reasoning, not just the symbol.
Refactor story: before and after, and the trade-off.
Edge cases and common mistakes.
Follow-up questions an interviewer might ask, with short answers.
Worked example: Two Sum, optimal solution
ts
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return [];
}
seen maps each value already visited to its position. It replaces the inner loop of the brute force.
The loop visits each entry once, so there are at most n rounds.
target - nums[i] is the only partner that works for the current number, so we look for exactly that.
j !== undefined matters because position 0 is a valid answer but counts as false in a plain if (j).
We look up before storing, so an entry cannot pair with itself. [3,3] with target 6 still works: the second 3 finds the first.
return [] covers input with no answer and keeps the return type consistent.
i	value	partner needed	in map?	map afterwards
0	3	3	no	3→0
1	2	4	no	3→0, 2→1
2	4	2	yes, at 1	returns [1,2]

Time is O(n) on average: one pass with constant-time average lookups. Space is O(n): in the worst case nearly every value is stored.

7. Code runner (from the proof of concept)
What was proven

Two Sum, Reverse Linked List, Invert Binary Tree and LRU Cache passed in TypeScript or JavaScript inside a Chromium Web Worker. Python versions passed in native Python. A wrong answer, a syntax error and an infinite loop were caught. TypeScript type errors were not caught. Pyodide, Next.js and Vercel deployment have not been tested.

JavaScript and TypeScript worker (proof of concept code)
js
importScripts('/typescript.js');
class ListNode{constructor(v=0,n=null){this.val=v;this.next=n}}
class TreeNode{constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r}}
const codec={
 raw:{dec:x=>x,enc:x=>x},
 list:{dec:a=>a.reduceRight((n,v)=>new ListNode(v,n),null),enc:n=>{const o=[];while(n&&o.length<1e5){o.push(n.val);n=n.next}return o}},
 tree:{dec:a=>{if(!a.length)return null;const r=new TreeNode(a[0]),q=[r];let i=1;while(i<a.length){const n=q.shift();for(const s of['left','right']){if(i<a.length&&a[i]!==null){n[s]=new TreeNode(a[i]);q.push(n[s])}i++}}return r},
       enc:r=>{const o=[],q=[r];while(q.length){const n=q.shift();if(n){o.push(n.val);q.push(n.left,n.right)}else o.push(null)}while(o.length&&o.at(-1)===null)o.pop();return o}}};
const norm=(v,c)=>JSON.stringify(c==='unordered'&&Array.isArray(v)?[...v].sort():v);
onmessage=({data:{code,lang,p,bench}})=>{
 try{
  if(lang==='ts')code=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
  const f=new Function('ListNode','TreeNode',code+`;return ${p.fn}`)(ListNode,TreeNode);
  if(bench){const times=bench.map(n=>{const a=Array.from({length:n},(_,i)=>i);const t=performance.now();for(let k=0;k<3;k++)f(a,2*n-3);return (performance.now()-t)/3});return postMessage({times})}
  const results=p.tests.map(t=>{let got;
   if(p.kind==='class'){let o;got=t.ops.map((op,i)=>{if(i===0){o=new f(...t.args[0]);return null}const r=o[op](...t.args[i]);return r===undefined?null:r})}
   else got=codec[p.out].enc(f(...t.args.map((a,i)=>codec[p.in[i]].dec(structuredClone(a)))));
   return {pass:norm(got,p.cmp)===norm(t.want,p.cmp),got}});
  postMessage({results});
 }catch(e){postMessage({error:String(e)})}
};

How it works:

importScripts loads the TypeScript compiler inside the worker. In Next.js, replace this with a module import.
ListNode and TreeNode are provided because tests are stored as plain arrays.
codec converts arrays into linked lists and trees before the call (dec), and back afterwards (enc). Trees use level order, with null for a missing child. The 1e5 limit stops a list with a cycle from looping forever.
norm turns a value into a string for comparison, sorting first when any order is accepted.
ts.transpileModule removes types so the browser can run the code. It does not type check.
new Function builds the user's code and returns the named function or class.
For class problems, the first operation constructs the object and the rest call its methods. undefined is recorded as null.
structuredClone gives each run a fresh copy, so code that changes its input cannot spoil the expected values.
bench times the function on growing inputs. It is written for Two Sum only; generalize it with a per-problem input generator.
Any thrown error is sent back as text.
Timeout (main thread)
ts
export function run(worker: Worker, message: unknown, ms = 5000) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => { worker.terminate(); resolve({ timeout: true }); }, ms);
    worker.onmessage = (e) => { clearTimeout(timer); worker.terminate(); resolve(e.data); };
    worker.postMessage(message);
  });
}

A worker runs on its own thread, so the page stays responsive during an infinite loop. terminate() is the only reliable way to stop it, which is why each JavaScript run uses a new worker.

Python harness (proof of concept code)
python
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
                setattr(n,s,TreeNode(a[i])); q.append(getattr(n,s))
            i+=1
    return r
def et(r):
    o=[]; q=deque([r])
    while q:
        n=q.popleft()
        if n: o.append(n.val); q+= [n.left,n.right]
        else: o.append(None)
    while o and o[-1] is None: o.pop()
    return o
dec={'raw':lambda x:x,'list':dl,'tree':dt}; enc={'raw':lambda x:x,'list':el,'tree':et}
def run(code,p):
    g={'ListNode':ListNode,'TreeNode':TreeNode}; exec(code,g); f=g[p['py']]; out=[]
    for t in p['tests']:
        if p.get('kind')=='class':
            o=f(*t['args'][0]); got=[None]+[getattr(o,op)(*a) for op,a in zip(t['ops'][1:],t['args'][1:])]
        else: got=enc[p['out']](f(*[dec[k](copy.deepcopy(a)) for k,a in zip(p['in'],t['args'])]))
        n=lambda v: sorted(v) if p.get('cmp')=='unordered' else v
        out.append(n(got)==n(t['want']))
    return out

How it works:

The two classes and the dl, el, dt, et helpers mirror the JavaScript converters.
exec loads the user's code into a private dictionary, then the function is looked up by name.
deepcopy protects test data from in-place changes.
The result is a list of true or false, one per test. Add the actual output and error text for the UI.
Moving Python into the browser
Run Pyodide in py.worker.ts and load it only when Python is first selected. Show a loading state.
Pin an exact Pyodide version after checking the latest release.
Keep one warm worker. Start the timeout only after Pyodide reports ready. After a timeout, terminate and recreate it.
Use a fresh globals dictionary for each run.
Custom adapters still needed

Linked List Cycle (build the cycle), Clone Graph (check that nodes are new), both Lowest Common Ancestor problems (pass node references), First Bad Version (inject the check function), Serialize and Deserialize (round trip), Find Median (compare decimals with tolerance), and every any-order answer (nested sorting; the proof of concept sorts only the top level).

Safety

User code runs only in the visitor's own browser. A worker has no page access but can still make network requests and use browser databases. Do not add features that run one person's code in another person's browser (such as share-by-link) without a sandboxed separate origin.

8. Design
Token	Light	Dark
background	#F5F6FA	#0C0E14
surface	#FFFFFF	#151823
border	#E1E4EE	#272C3D
text	#12141C	#EEF0F8
muted	#4A5166	#A8B0C6
accent	#3D45D8	#9AA2FF
Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (code).
Home: headline, "Continue" button, progress ring, streak, expandable week groups, and tabs for week groups or all problems. Problem cards retain difficulty pills.
Practice: explanation tabs (Clarify, Brute force, Optimize, Walkthrough, Edge cases) beside the editor, results and speed chart. Stack on phones.
Theme toggle in the header; remember the choice; match the editor theme; no flash on load.
Polish: card lift on hover, progress ring animation, staggered test results, a small celebration on first solve, command palette (Ctrl/Cmd+K), step-by-step visualizer for arrays, trees and graphs, activity heatmap.
Respect prefers-reduced-motion, keyboard use and readable contrast.
9. Phases and acceptance checks
Phase 1: foundation
[ ] App, theme toggle, three screens, credits page
[ ] JS/TS runner with timeout; show TypeScript errors from the editor
[ ] Python runner with Pyodide
[ ] 5 problems with full explanations
[ ] npm run verify:content passes for every reference solution in both languages
[ ] Playwright: pass, fail, syntax error and infinite loop in each language
[ ] Deployed to Vercel and checked on a phone
Phase 2: content
[ ] Remaining 70 problems, one week at a time, each reviewed and passing
Phase 3: practice tools and polish
[ ] Mock interview timer, progressive hints, spaced review, speed charts, visualizer, heatmap, command palette, export and import of progress
Phase 4: AI interviewer (optional)
[ ] AI SDK in a server route, key kept in environment variables, rate limit and spending cap
[ ] Tell users that their code is sent to a model provider and update the privacy text
10. Deploy
Push to GitHub.
Import the repository in Vercel and deploy with the default Next.js settings.
Confirm the Python runtime loads in production and check any content security policy.
11. Problem list

Week 1 (13): Two Sum; Valid Parentheses; Merge Two Sorted Lists; Best Time to Buy and Sell Stock; Valid Palindrome; Invert Binary Tree; Valid Anagram; Binary Search; Flood Fill; Lowest Common Ancestor of a Binary Search Tree; Balanced Binary Tree; Linked List Cycle; Implement Queue using Stacks

Week 2 (12): First Bad Version; Ransom Note; Climbing Stairs; Longest Palindrome; Reverse Linked List; Majority Element; Add Binary; Diameter of Binary Tree; Middle of the Linked List; Maximum Depth of Binary Tree; Contains Duplicate; Maximum Subarray

Week 3 (8): Insert Interval; 01 Matrix; K Closest Points to Origin; Longest Substring Without Repeating Characters; 3Sum; Binary Tree Level Order Traversal; Clone Graph; Evaluate Reverse Polish Notation

Week 4 (8): Course Schedule; Implement Trie (Prefix Tree); Coin Change; Product of Array Except Self; Min Stack; Validate Binary Search Tree; Number of Islands; Rotting Oranges

Week 5 (8): Search in Rotated Sorted Array; Combination Sum; Permutations; Merge Intervals; Lowest Common Ancestor of a Binary Tree; Time Based Key-Value Store; Accounts Merge; Sort Colors

Week 6 (9): Word Break; Partition Equal Subset Sum; String to Integer (atoi); Spiral Matrix; Subsets; Binary Tree Right Side View; Longest Palindromic Substring; Unique Paths; Construct Binary Tree from Preorder and Inorder Traversal

Week 7 (7): Container With Most Water; Letter Combinations of a Phone Number; Word Search; Find All Anagrams in a String; Minimum Height Trees; Task Scheduler; LRU Cache

Week 8 (10): Kth Smallest Element in a BST; Minimum Window Substring; Serialize and Deserialize Binary Tree; Trapping Rain Water; Find Median from Data Stream; Word Ladder; Basic Calculator; Maximum Profit in Job Scheduling; Merge k Sorted Lists; Largest Rectangle in Histogram