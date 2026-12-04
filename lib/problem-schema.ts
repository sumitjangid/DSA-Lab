import { z } from "zod";

export const problemMetaSchema = z.object({
  slug: z.string(),
  title: z.string(),
  week: z.number(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  source: z.string().url(),
  fn: z.object({ ts: z.string(), py: z.string() }),
  kind: z.enum(["function", "class"]),
  inputs: z.array(z.enum(["raw", "list", "tree", "cycleList", "treeNode"])),
  output: z.enum(["raw", "list", "tree", "treeNode"]),
  compare: z.enum(["exact", "unordered", "nested"]),
  complexity: z.record(z.string(), z.object({ time: z.string(), space: z.string() })),
});
