export default function CreditsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold">Credits and legal</h1>
      <div className="space-y-8 text-sm leading-7 text-muted">
        <section>
          <h2 className="mb-2 text-xl text-text">Study list</h2>
          <p>
            The Grind 75 list and its study order come from Yangshun Tay&apos;s{" "}
            <a className="text-accent underline" href="https://www.techinterviewhandbook.org/grind75/">Grind 75</a>,
            {" "}part of the{" "}
            <a className="text-accent underline" href="https://github.com/yangshun/tech-interview-handbook">Tech Interview Handbook</a>.
          </p>
          <p className="mt-2">
            <strong>Credit:</strong> Grind 75 list curated by Yangshun Tay, Tech Interview Handbook.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl text-text">Problems</h2>
          <p>
            Summaries, explanations, solutions and test cases are written for this project.
            Original problem statements are not copied; every practice page links to the original LeetCode problem.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl text-text">Open-source software</h2>
          <p>
            Next.js (MIT), Monaco Editor (MIT), Pyodide (MPL 2.0), TypeScript (Apache 2.0),
            React (MIT), Tailwind CSS (MIT), next-themes (MIT), motion (MIT), Zod (MIT),
            Inter, Space Grotesk and JetBrains Mono (SIL Open Font License 1.1).
            Full package notices are in <code>THIRD_PARTY_NOTICES.md</code>.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl text-text">Trademarks</h2>
          <p>
            LeetCode is a trademark of its owner. O(better) is an independent, non-commercial study
            project, not affiliated with or endorsed by LeetCode, Tech Interview Handbook or Vercel.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl text-text">Your data</h2>
          <p>
            Code and progress stay in this visitor&apos;s browser. The hosting provider may keep standard server logs.
          </p>
        </section>
        <p className="border-t border-border pt-6">
          These rules lower risk. They are not legal advice.
        </p>
      </div>
    </main>
  );
}
