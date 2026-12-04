import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ProgressRing } from "@/components/progress-ring";
import { ProblemBrowser } from "@/components/problem-browser";

type ProblemMeta = {
  slug: string;
  title: string;
  week: number;
  difficulty: string;
};

function getProblems(): ProblemMeta[] {
  const base = path.join(process.cwd(), "content", "problems");
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => JSON.parse(fs.readFileSync(path.join(base, entry.name, "meta.json"), "utf8")))
    .sort((a, b) => a.week - b.week || a.title.localeCompare(b.title));
}

export default function Home() {
  const problems = getProblems();
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <section className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Grind 75 practice</p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">Build the muscle memory for interviews.</h1>
          <p className="mt-4 max-w-xl text-muted">
            {problems.length} practice {problems.length === 1 ? "problem" : "problems"} with original explanations, timed browser runners, and solutions you can reveal when you are ready.
          </p>
          {problems[0] && (
            <Link href={`/problems/${problems[0].slug}`} className="mt-7 inline-flex rounded-lg bg-accent px-5 py-3 font-semibold text-white">
              Continue
            </Link>
          )}
        </div>
        <ProgressRing total={75} slugs={problems.map((problem) => problem.slug)} />
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Your practice set</h2>
        <ProblemBrowser problems={problems} />
      </section>
    </main>
  );
}
