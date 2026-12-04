import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { PracticeScreen } from "@/components/practice-screen";

export const instant = false;

export function generateStaticParams() {
  const base = path.join(process.cwd(), "content", "problems");
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ slug: entry.name }));
}

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = path.join(process.cwd(), "content", "problems", slug);
  if (!fs.existsSync(base)) notFound();
  const read = (file: string) => fs.readFileSync(path.join(base, file), "utf8");
  const meta = JSON.parse(read("meta.json"));
  const tests = JSON.parse(read("tests.json"));
  return (
    <PracticeScreen
      meta={meta}
      tests={tests}
      explanation={read("explain.md")}
      tsSolution={read("solution.ts")}
      pySolution={read("solution.py")}
    />
  );
}
