"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { loadProgress, saveProgress } from "@/lib/progress";
import { runWorker } from "@/lib/runner/run";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

type Meta = {
  slug: string;
  title: string;
  difficulty: string;
  source: string;
  fn: { ts: string; py: string };
  kind: "function" | "class";
  inputs: string[];
  output: string;
  compare: "exact" | "unordered" | "nested";
  complexity: Record<string, { time: string; space: string }>;
};

export function PracticeScreen({ meta, tests, explanation, tsSolution, pySolution }: {
  meta: Meta;
  tests: unknown[];
  explanation: string;
  tsSolution: string;
  pySolution: string;
}) {
  const { resolvedTheme } = useTheme();
  const [language, setLanguage] = useState<"ts" | "js" | "py">("ts");
  const [code, setCode] = useState(tsSolution.replace(/^export\s+/, ""));
  const [showSolution, setShowSolution] = useState(false);
  const [tab, setTab] = useState("Clarify");
  const [result, setResult] = useState<{ pass: boolean; got: unknown }[] | null>(null);
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const progress = loadProgress();
    progress[meta.slug] = "started";
    saveProgress(progress);
  }, [meta.slug]);

  function switchLanguage(next: "ts" | "js" | "py") {
    setLanguage(next);
    setCode(next === "py" ? pySolution : next === "js"
      ? tsSolution.replace(/^export\s+(?:function|class)\s+/, "")
      : tsSolution.replace(/^export\s+/, ""));
  }

  async function runCode() {
    setRunning(true);
    setError("");
    setResult(null);
    const workerUrl = language === "py" ? "/py-worker.mjs" : "/js-worker.js";
    const worker = new Worker(workerUrl, language === "py" ? { type: "module" } : undefined);
    const workerResult = await runWorker(worker, {
      code,
      lang: language === "py" ? "py" : language,
      p: { ...meta, in: meta.inputs, out: meta.output, cmp: meta.compare, tests },
    }, language === "py" ? 30000 : 5000);
    setRunning(false);
    if ("timeout" in workerResult) setError("Time limit exceeded (5 seconds)");
    else if ("error" in workerResult) setError(workerResult.error);
    else {
      setResult(workerResult.results);
      if (workerResult.results.every((item) => item.pass)) {
        const progress = loadProgress();
        progress[meta.slug] = "solved";
        saveProgress(progress);
      }
    }
  }

  const sections = Object.fromEntries(
    ["In plain words", "Clarifying questions", "Brute force", "The insight", "Optimal solution", "Line-by-line walkthrough", "Dry run", "Complexity", "Refactor story", "Edge cases and common mistakes", "Follow-up questions"].map((title) => {
      const marker = `# ${title}`;
      const start = explanation.indexOf(marker);
      if (start === -1) return [title, ""];
      const rest = explanation.slice(start + marker.length);
      const next = rest.search(/\n# /);
      return [title, rest.slice(0, next === -1 ? undefined : next).trim()];
    })
  );
  const tabNames: Record<string, string> = {
    Clarify: "In plain words",
    "Brute force": "Brute force",
    Optimize: "Optimal solution",
    Walkthrough: "Line-by-line walkthrough",
    "Edge cases": "Edge cases and common mistakes",
  };

  return (
    <main className="mx-auto grid w-full max-w-[1500px] gap-4 px-4 py-6 xl:grid-cols-[1fr_1fr]">
      <section className="rounded-xl border border-border bg-surface p-5">
        <div className="mb-5">
          <a className="text-xs text-accent underline" href={meta.source} target="_blank" rel="noreferrer">Original problem</a>
          <h1 className="mt-2 text-3xl font-bold">{meta.title}</h1>
          <p className="mt-1 text-sm text-muted">{meta.difficulty} · {meta.complexity.optimal.time} · {meta.complexity.optimal.space}</p>
        </div>
        <div className="mb-3 flex gap-1 overflow-x-auto border-b border-border">
          {Object.keys(tabNames).map((name) => (
            <button key={name} onClick={() => setTab(name)}
              className={`px-3 py-2 text-sm ${tab === name ? "border-b-2 border-accent text-accent" : "text-muted"}`}>{name}</button>
          ))}
        </div>
        <article className="prose-sm max-h-[58vh] overflow-y-auto whitespace-pre-wrap text-muted">
          <h2 className="mb-3 text-lg text-text">{tab}</h2>
          {sections[tabNames[tab]] || "Explanation unavailable."}
        </article>
      </section>

      <section className="min-w-0 rounded-xl border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-3">
          <div className="flex gap-1">
            {(["ts", "js", "py"] as const).map((item) => (
              <button key={item} onClick={() => switchLanguage(item)}
                className={`rounded px-3 py-1.5 text-sm ${language === item ? "bg-accent text-white" : "text-muted"}`}>
                {item === "ts" ? "TypeScript" : item === "js" ? "JavaScript" : "Python"}
              </button>
            ))}
          </div>
          <button onClick={() => setShowSolution((value) => !value)}
            className="flex items-center gap-2 rounded border border-border px-3 py-1.5 text-sm" aria-expanded={showSolution}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {showSolution
                ? <><path d="M3 3l18 18" /><path d="M10.5 10.5a2 2 0 002.9 2.9" /><path d="M9.9 4.6A10.7 10.7 0 0112 4c5.5 0 9 8 9 8a16 16 0 01-2.1 3.1M6.6 6.6C4.2 8.4 3 12 3 12s3.5 8 9 8c1.1 0 2.1-.3 3-.7" /></>
                : <><path d="M2 12s3.5-8 10-8 10 8 10 8-3.5 8-10 8S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>}
            </svg>
            {showSolution ? "Hide solution" : "Show solution"}
          </button>
        </div>
        {showSolution && (
          <pre className="max-h-64 overflow-auto border-b border-border bg-background p-4 text-xs"><code>{language === "py" ? pySolution : tsSolution}</code></pre>
        )}
        <div className="h-[55vh] min-h-[420px]">
          <Editor
            height="100%"
            language={language === "py" ? "python" : "typescript"}
            value={code}
            theme={resolvedTheme === "dark" ? "vs-dark" : "light"}
            onChange={(value) => setCode(value || "")}
            options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: "JetBrains Mono", scrollBeyondLastLine: false, automaticLayout: true }}
          />
        </div>
        <div className="border-t border-border p-3">
          <button onClick={runCode} disabled={running}
            className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-white disabled:opacity-60">
            {running ? "Running…" : "Run tests"}
          </button>
          {error && <p className="mt-3 rounded bg-red-500/10 p-3 text-sm text-red-500">{error}</p>}
          {result && (
            <div className="mt-3 grid gap-2">
              {result.map((item, index) => (
                <div key={index} className={`rounded border p-3 text-sm ${item.pass ? "border-green-500/40" : "border-red-500/40"}`}>
                  <strong>{item.pass ? "Passed" : "Failed"}</strong> · Test {index + 1}
                  {!item.pass && <pre className="mt-2 whitespace-pre-wrap text-muted">Got: {JSON.stringify(item.got)}</pre>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
