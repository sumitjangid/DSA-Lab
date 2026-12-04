import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ProgressRing } from "@/components/progress-ring";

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
          <p className="mt-4 max-w-xl text-muted">Five complete problems with original explanations, timed browser runners, and solutions you can reveal when you are ready.</p>
          {problems[0] && (
            <Link href={`/problems/${problems[0].slug}`} className="mt-7 inline-flex rounded-lg bg-accent px-5 py-3 font-semibold text-white">
              Continue
            </Link>
          )}
        </div>
        <ProgressRing value={0} />
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Your practice set</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <Link key={problem.slug} href={`/problems/${problem.slug}`}
              className="group rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-muted">Week {problem.week}</span>
                <span className="rounded-full border border-border px-2 py-1 text-xs">{problem.difficulty}</span>
              </div>
              <h3 className="font-heading text-lg font-semibold group-hover:text-accent">{problem.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
