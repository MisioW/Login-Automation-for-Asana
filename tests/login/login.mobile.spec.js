import { test, expect } from "@playwright/test";

test.beforeEach(
  "should login with existing admin account",
  async ({ page }) => {
    await page.goto("/");
    await page.locator('[id="username"]').fill("admin");
    await page.locator('[id="password"]').fill("password123");
    await page.getByRole("button", { name: "Sign in" }).click();
  }
);

test('Test Case 4: Verify "Push notification system" is in To Do column with correct tags', async ({
  page,
}) => {
  await page.getByRole("button", { name: "Mobile Application" }).click();
  const todoColumn = page
    .getByRole("heading", { name: /^To Do/ })
    .locator("..");
  const task = todoColumn.getByText("Push notification system", {
    exact: true,
  });
  await expect(task).toBeVisible();
  const taskCard = task.locator("..");
  await expect(taskCard.getByText("Feature")).toBeVisible();
});

test('Test Case 5: Verify "Offline mode" is in In Progress column with correct tags', async ({
  page,
}) => {
  await page.getByRole("button", { name: "Mobile Application" }).click();
  const inProgressColumn = page
    .getByRole("heading", { name: /^In Progress/ })
    .locator("..");
  const task = inProgressColumn.getByText("Offline mode", { exact: true });
  await expect(task).toBeVisible();
  const taskCard = task.locator("..");
  await expect(taskCard.getByText("Feature")).toBeVisible();
  await expect(taskCard.getByText("High Priority")).toBeVisible();
});

test('Test Case 6: Verify "App icon design" is in Done column with correct tags', async ({
  page,
}) => {
  await page.getByRole("button", { name: "Mobile Application" }).click();
  const doneColumn = page.getByRole("heading", { name: /^Done/ }).locator("..");
  const designTag = page.locator("span.px-2.py-1.rounded-full", {
    hasText: "Design",
  });
  await expect(designTag).toBeVisible();
});
