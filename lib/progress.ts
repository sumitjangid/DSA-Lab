export type Progress = Record<string, "started" | "solved">;

export function loadProgress(): Progress {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("75-reps-progress") || "{}");
  } catch {
    return {};
  }
}

export function saveProgress(progress: Progress): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("75-reps-progress", JSON.stringify(progress));
  } catch {
    // Browsers may block storage in private or restricted contexts.
  }
}
