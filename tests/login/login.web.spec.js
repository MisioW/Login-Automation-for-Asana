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

test('Test Case 1: Verify "Implement user authentication" is in To Do column with correct tags', async ({
  page,
}) => {
  const todoColumn = page
    .getByRole("heading", { name: /^To Do/ })
    .locator("..");
  const task = todoColumn.getByText("Implement user authentication", {
    exact: true,
  });
  await expect(task).toBeVisible();
  const taskCard = task.locator("..");
  await expect(taskCard.getByText("Feature")).toBeVisible();
  await expect(taskCard.getByText("High Priority")).toBeVisible();
});

test('Test Case 2: Verify "Fix navigation bug" is in To Do column with correct tags', async ({
  page,
}) => {
const bugTag = page
  .getByRole('heading', { name: /^To Do/ })
  .locator('..') 
  .getByRole('heading', { name: 'Fix navigation bug' })
  .locator('..') 
  .getByText('Bug', { exact: true, selector: 'span' });

await expect(bugTag).toBeVisible();
});

test('Test Case 3: Verify "Design system updates" is in In Progress column with correct tags', async ({
  page,
}) => {
  const designTag = page
  .getByRole('heading', { name: /^In Progress/ })
  .locator('..') 
  .getByRole('heading', { name: 'Design system updates' })
  .locator('..') 
  .getByText('Design', { exact: true, selector: 'span' });

await expect(designTag).toBeVisible();

});
