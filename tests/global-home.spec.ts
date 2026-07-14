import { expect, test } from "@playwright/test";

test("global Docs has products but no global version", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Phoxia • Docs");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Documentation");
  await expect(page.getByRole("link", { name: /Phoxia Kit/ })).toHaveAttribute("href", "/kit");
  await expect(page.getByLabel("Product version")).toHaveCount(0);
  await expect(page.getByText("Search coming soon", { exact: true })).toBeVisible();
  await expect(page.locator("kbd")).toHaveCount(0);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.getByText(/RFC \d+/)).toHaveCount(0);
  await expect(page.locator("footer")).toHaveCount(0);
});

test("placeholder routes are deployable", async ({ page }) => {
  for (const path of ["/kit", "/pt-BR"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  }
});

test("menus expose selection and close with Escape or outside click", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Language").click();
  await expect(page.getByRole("link", { name: /English English/ })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: /English English/ })).toHaveCount(0);

  await page.getByLabel("Theme").click();
  await expect(page.getByRole("button", { name: "System", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.locator("main").click({ position: { x: 1, y: 1 } });
  await expect(page.getByRole("button", { name: "System", exact: true })).toHaveCount(0);
});

test("theme validates storage and follows system changes", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("phoxia-docs-theme", "broken"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("phoxia-docs-theme"))).toBe("system");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
