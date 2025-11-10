import { test, expect } from "@playwright/test";

test.describe("Eventia Frontend Responsiveness", () => {
  const sizes = [
    { name: "Mobile", width: 375, height: 667 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "Desktop", width: 1440, height: 900 },
  ];

  for (const size of sizes) {
    test(`Layout check on ${size.name}`, async ({ page }) => {
      // Set viewport
      await page.setViewportSize({ width: size.width, height: size.height });

      // 1️⃣ Home page
      await page.goto("http://localhost:5173", { waitUntil: "networkidle" });

      // Check navbar
      await expect(page.locator("nav")).toBeVisible();

      // Check event cards (replace selector with your actual class)
      await expect(page.locator(".event-card")).toHaveCountGreaterThan(0);

      // Check booking button
      await expect(page.locator("button.book-now")).toBeVisible();

      // 2️⃣ Login page
      await page.goto("http://localhost:5173/user/login", { waitUntil: "networkidle" });

      await expect(page.locator("form")).toBeVisible();
      await expect(page.locator("input[name=email]")).toBeVisible();
      await expect(page.locator("input[name=password]")).toBeVisible();
      await expect(page.locator("button[type=submit]")).toBeVisible();

      // Screenshot
      await page.screenshot({
        path: `screenshots/${size.name}.png`,
        fullPage: true,
      });
    });
  }
});
