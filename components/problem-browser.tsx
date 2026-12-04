"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";

type ProblemMeta = {
  slug: string;
  title: string;
  week: number;
  difficulty: string;
};

type ProblemView = "weeks" | "all";

function ProblemCard({ problem }: { problem: ProblemMeta }) {
  return (
    <Link
      href={`/problems/${problem.slug}`}
      data-problem-card
      className="group rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted">Week {problem.week}</span>
        <span className="rounded-full border border-border px-2 py-1 text-xs">{problem.difficulty}</span>
      </div>
      <h3 className="font-heading text-lg font-semibold group-hover:text-accent">{problem.title}</h3>
    </Link>
  );
}

export function ProblemBrowser({ problems }: { problems: ProblemMeta[] }) {
  const [view, setView] = useState<ProblemView>("weeks");
  const tabRefs = useRef<Record<ProblemView, HTMLButtonElement | null>>({ weeks: null, all: null });
  const problemsByWeek = new Map<number, ProblemMeta[]>();

  for (const problem of problems) {
    const weekProblems = problemsByWeek.get(problem.week) ?? [];
    weekProblems.push(problem);
    problemsByWeek.set(problem.week, weekProblems);
  }

  const weekGroups = Array.from(problemsByWeek.entries()).sort(([weekA], [weekB]) => weekA - weekB);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextView: ProblemView;

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      nextView = view === "weeks" ? "all" : "weeks";
    } else if (event.key === "Home") {
      nextView = "weeks";
    } else if (event.key === "End") {
      nextView = "all";
    } else {
      return;
    }

    event.preventDefault();
    setView(nextView);
    tabRefs.current[nextView]?.focus();
  }

  return (
    <>
      <div className="inline-flex rounded-lg border border-border bg-background p-1" role="tablist" aria-label="Problem views">
        <button
          ref={(element) => { tabRefs.current.weeks = element; }}
          id="problem-tab-weeks"
          type="button"
          role="tab"
          aria-selected={view === "weeks"}
          aria-controls="problem-panel"
          tabIndex={view === "weeks" ? 0 : -1}
          onClick={() => setView("weeks")}
          onKeyDown={handleTabKeyDown}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${view === "weeks" ? "bg-surface shadow-sm" : "text-muted hover:text-text"}`}
        >
          By week
        </button>
        <button
          ref={(element) => { tabRefs.current.all = element; }}
          id="problem-tab-all"
          type="button"
          role="tab"
          aria-selected={view === "all"}
          aria-controls="problem-panel"
          tabIndex={view === "all" ? 0 : -1}
          onClick={() => setView("all")}
          onKeyDown={handleTabKeyDown}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${view === "all" ? "bg-surface shadow-sm" : "text-muted hover:text-text"}`}
        >
          All problems <span className="ml-1 text-muted">({problems.length})</span>
        </button>
      </div>

      <div
        id="problem-panel"
        role="tabpanel"
        aria-labelledby={view === "weeks" ? "problem-tab-weeks" : "problem-tab-all"}
        tabIndex={0}
        className="mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {view === "weeks" ? (
          <div className="space-y-3">
            {weekGroups.map(([week, weekProblems]) => (
              <details key={week} className="rounded-xl border border-border bg-surface">
                <summary className="cursor-pointer rounded-xl p-4 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  Week {week}
                  <span className="ml-2 text-sm font-normal text-muted">
                    {weekProblems.length} {weekProblems.length === 1 ? "problem" : "problems"}
                  </span>
                </summary>
                <div className="border-t border-border p-3 sm:p-4">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {weekProblems.map((problem) => <ProblemCard key={problem.slug} problem={problem} />)}
                  </div>
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem) => <ProblemCard key={problem.slug} problem={problem} />)}
          </div>
        )}
      </div>
    </>
  );
}
