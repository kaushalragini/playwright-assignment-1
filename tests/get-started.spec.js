const { test, expect } = require("@playwright/test");
const { openLoginPage } = require("../helpers/loginHelper.js.");

test("EventHub login page loads", async ({ page }) => {
  // Playwright actions return Promises. `await` waits for each step
  // to finish in the browser — prevents timing issues and flaky tests.
  await openLoginPage(page);
  await expect(page.getByPlaceholder("you@email.com")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
});
test("simple login-page test", async ({ page }) => {
  await openLoginPage(page);
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
  await expect(
    page.getByRole("heading", { name: "Sign in to EventHub" }),
  ).toBeVisible();
});
