import { test, expect } from "@playwright/test";

test.describe("Arcade site", () => {
  test("home shows game placeholder", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("img", { name: "Game title screen" }),
    ).toBeVisible();
  });

  test("footer navigates to biography", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Biography" }).click();
    await expect(page).toHaveURL("/biography");
    await expect(
      page.getByRole("heading", { name: "Biography", level: 1 }),
    ).toBeVisible();
  });

  test("footer navigates to store", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Store" }).click();
    await expect(page).toHaveURL("/store");
    await expect(
      page.getByRole("heading", { name: "Store", level: 1 }),
    ).toBeVisible();
  });

  test("footer navigates to schedule", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Schedule" }).click();
    await expect(page).toHaveURL("/schedule");
    await expect(
      page.getByRole("heading", { name: "Schedule", level: 1 }),
    ).toBeVisible();
  });

  test("start button returns home", async ({ page }) => {
    await page.goto("/biography");
    await page.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("img", { name: "Game title screen" }),
    ).toBeVisible();
  });
});
