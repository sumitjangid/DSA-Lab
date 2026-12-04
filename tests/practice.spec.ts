import { test, expect } from "@playwright/test";

async function replaceEditor(page: import("@playwright/test").Page, code: string) {
  await page.locator(".monaco-editor").click();
  await page.keyboard.press("Control+A");
  await page.keyboard.insertText(code);
}

test("home groups problems by week and provides an all-problems tab", async ({ page }) => {
  await page.goto("/");
  const weekTab = page.getByRole("tab", { name: "By week" });
  const allProblemsTab = page.getByRole("tab", { name: /All problems/ });

  await expect(page.getByRole("heading", { name: "Your practice set" })).toBeVisible();
  await expect(weekTab).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("details")).not.toHaveCount(0);
  await expect(page.getByRole("link", { name: "Two Sum" })).toBeHidden();

  await page.locator("summary").filter({ hasText: "Week 1" }).click();
  await expect(page.getByRole("link", { name: "Two Sum" })).toBeVisible();

  const problemCount = Number((await allProblemsTab.innerText()).match(/\d+/)?.[0]);
  await allProblemsTab.click();
  await expect(allProblemsTab).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("details")).toHaveCount(0);
  await expect(page.locator("[data-problem-card]")).toHaveCount(problemCount);
  await expect(page.getByRole("link", { name: "Two Sum" })).toBeVisible();

  await allProblemsTab.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(weekTab).toBeFocused();
  await expect(weekTab).toHaveAttribute("aria-selected", "true");
});

test("solution can be shown and hidden", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await expect(page).toHaveTitle("O(better)");
  await expect(page.getByRole("link", { name: "O(better)" })).toBeVisible();
  await expect(page.locator('link[rel="icon"]').last()).toHaveAttribute("href", /icon\.svg/);
  await expect(page.getByRole("contentinfo")).not.toContainText("Grind 75 list curated");
  await expect(page.getByRole("heading", { name: "Two Sum" })).toBeVisible();
  await expect(page.locator("#reference-solution")).toHaveCount(0);
  await page.getByRole("button", { name: "Show solution" }).click();
  await expect(page.getByText("const seen = new Map")).toBeVisible();
  await page.getByRole("button", { name: "Hide solution" }).click();
  await expect(page.getByRole("button", { name: "Show solution" })).toBeVisible();
});

test("TypeScript pass, fail, syntax and timeout", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await replaceEditor(page, "function twoSum(nums: number[], target: number): number[] { const i = nums.findIndex((value, index) => nums.slice(index + 1).includes(target - value)); return i < 0 ? [] : [i, nums.indexOf(target - nums[i], i + 1)]; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible();
  const firstResult = page.locator("pre").filter({ hasText: "Input: [[2,7,11,15],9]" });
  await expect(firstResult).toContainText("Expected: [0,1]");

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
  await replaceEditor(page, "def two_sum(nums, target): return next(([i, j] for i, value in enumerate(nums) for j in range(i + 1, len(nums)) if value + nums[j] == target), [])");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, "def two_sum(nums, target):\n    return [999, 999]");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Failed").first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, "def broken(: pass");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText(/SyntaxError|error/i).first()).toBeVisible({ timeout: 30_000 });

  await replaceEditor(page, 'def two_sum(nums, target): exec("while True: pass")');
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Time limit exceeded")).toBeVisible({ timeout: 35_000 });
});

test("custom test cases are validated and included in results", async ({ page }) => {
  await page.goto("/problems/two-sum");
  await replaceEditor(page, "function twoSum(nums: number[], target: number): number[] { const i = nums.findIndex((value, index) => nums.slice(index + 1).includes(target - value)); return i < 0 ? [] : [i, nums.indexOf(target - nums[i], i + 1)]; }");
  await page.getByLabel("Add a custom test case").fill("{");
  await page.getByRole("button", { name: "Add test case" }).click();
  await expect(page.locator('p[role="alert"]')).toContainText("JSON");
  await page.getByLabel("Add a custom test case").fill('{"args":[[1,4],5],"want":[0,1]}');
  await page.getByRole("button", { name: "Add test case" }).click();
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Custom test 1")).toBeVisible();
  await expect(page.getByText(/Input: \[\[1,4\],5\]/)).toBeVisible();
});

test("tree-node and cyclic-list adapters run in the browser worker", async ({ page }) => {
  await page.goto("/problems/linked-list-cycle");
  await replaceEditor(page, "function hasCycle(head: ListNode | null): boolean { let slow = head; let fast = head; while (fast !== null && fast.next !== null) { slow = slow!.next; fast = fast.next.next; if (slow === fast) return true; } return false; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible();

  await page.goto("/problems/lowest-common-ancestor-bst");
  await replaceEditor(page, "function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null { let node = root; while (node !== null) { if (p!.val < node.val && q!.val < node.val) node = node.left; else if (p!.val > node.val && q!.val > node.val) node = node.right; else return node; } return null; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible();

  await page.getByRole("button", { name: "Python" }).click();
  await replaceEditor(page, "def lowest_common_ancestor(root, p, q): return lowest_common_ancestor(root.left, p, q) if p.val < root.val and q.val < root.val else lowest_common_ancestor(root.right, p, q) if p.val > root.val and q.val > root.val else root");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible({ timeout: 30_000 });
});

test("First Bad Version receives the test-specific API stub", async ({ page }) => {
  await page.goto("/problems/first-bad-version");
  await replaceEditor(page, "function firstBadVersion(n: number): number { let left = 1; let right = n; while (left < right) { const mid = left + Math.floor((right - left) / 2); if (isBadVersion(mid)) right = mid; else left = mid + 1; } return left; }");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible();

  await page.getByRole("button", { name: "Python" }).click();
  await replaceEditor(page, "def first_bad_version(n): return next(version for version in range(1, n + 1) if isBadVersion(version))");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("Passed").first()).toBeVisible({ timeout: 30_000 });
});
