import { test, expect, type Page } from "@playwright/test";
import { marqueeTitle } from "../src/lib/arcade/site";

async function expectGameScreen(page: Page) {
  const placeholder = page.getByRole("img", { name: "Game title screen" });
  const canvas = page.locator("#unity-canvas");
  await expect(placeholder.or(canvas)).toBeVisible();
}

test.describe("Arcade site", () => {
  test("home shows the game screen", async ({ page }) => {
    await page.goto("/");
    await expectGameScreen(page);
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

  test("marquee shows the arcade title on home and biography", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("banner").getByText(marqueeTitle),
    ).toBeVisible();

    await page.goto("/biography");
    await expect(
      page.getByRole("banner").getByText(marqueeTitle),
    ).toBeVisible();
  });

  test("marquee stays inside the viewport on phone and desktop", async ({
    page,
  }) => {
    for (const size of [
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewportSize(size);
      await page.goto("/");
      const box = await page.getByRole("banner").boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(size.height);
    }
  });

  test("footer keeps a single joystick", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Joystick" })).toHaveCount(1);
    await expect(page.getByRole("button", { name: "Left joystick" })).toHaveCount(
      0,
    );
  });

  test("home button returns home", async ({ page }) => {
    await page.goto("/biography");
    await page.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL("/");
    await expectGameScreen(page);
  });
});
