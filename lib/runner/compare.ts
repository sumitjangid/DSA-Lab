export function normalize(value: unknown, compare: "exact" | "unordered" | "nested") {
  if (compare === "unordered" && Array.isArray(value)) {
    return [...value].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  }
  if (compare === "nested" && Array.isArray(value)) {
    return value.map((item) => Array.isArray(item)
      ? [...item].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
      : item);
  }
  return value;
}

export function valuesEqual(got: unknown, want: unknown, compare: "exact" | "unordered" | "nested") {
  return JSON.stringify(normalize(got, compare)) === JSON.stringify(normalize(want, compare));
}
