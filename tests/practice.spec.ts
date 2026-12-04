import { test, expect } from "@playwright/test";

async function replaceEditor(page: import("@playwright/test").Page, code: string) {
  await page.locator(".monaco-editor").click();
  await page.keyboard.press("Control+A");
  await page.keyboard.insertText(code);
}

test("solution can be shown and hidden", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await expect(page.getByRole("heading", { name: "Two Sum" })).toBeVisible();
  await page.getByRole("button", { name: "Show solution" }).click();
  await expect(page.getByText("const seen = new Map")).toBeVisible();
  await page.getByRole("button", { name: "Hide solution" }).click();
  await expect(page.getByRole("button", { name: "Show solution" })).toBeVisible();
});

test("TypeScript pass, fail, syntax and timeout", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible();

  await replaceEditor(page, "function twoSum(nums: number[], target: number): number[] { return [999, 999]; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Failed").first()).toBeVisible();

  await replaceEditor(page, "function broken(");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText(/Syntax|error/i).first()).toBeVisible();

  await replaceEditor(page, "function twoSum(nums: number[], target: number): number[] { while (true) {} return []; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Time limit exceeded")).toBeVisible({ timeout: 10_000 });
});

test("Python pass, fail, syntax and timeout", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await page.getByRole("button", { name: "Python" }).click();
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, "def two_sum(nums, target):\n    return [999, 999]");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Failed").first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, "def broken(:\n    pass");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText(/SyntaxError|error/i).first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, "def two_sum(nums, target):\n    while True:\n        pass");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Time limit exceeded")).toBeVisible({ timeout: 35_000 });
});
