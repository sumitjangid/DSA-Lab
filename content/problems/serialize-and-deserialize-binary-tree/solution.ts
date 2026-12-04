export function serializeTree(values: Array<number | null>): string {
 if (!values.length) return "";
 const serialized: string[] = [];
 for (const value of values) serialized.push(value === null ? "null" : String(value));
 while (serialized.at(-1) === "null") serialized.pop();
 return serialized.join(",");
}
