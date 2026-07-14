import { expect, test } from "@playwright/test";

test("global Docs has products but no global version", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Phoxia • Docs");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Documentation");
  await expect(page.getByRole("link", { name: /Phoxia Kit/ })).toHaveAttribute("href", "/kit");
  await expect(page.locator(".product")).toHaveCount(5);
  await expect(page.locator(".product .metadata")).toHaveCount(5);
  await expect(page.getByText("0 documented", { exact: true })).toBeVisible();
  await expect(page.getByText("Available", { exact: true })).toHaveCount(0);
  await expect(page.locator(".product").getByText("Coming soon", { exact: true })).toHaveCount(10);
  await expect(page.getByLabel("Product version")).toHaveCount(0);
  await expect(page.getByText("Search coming soon", { exact: true })).toBeVisible();
  await expect(page.locator("kbd")).toHaveCount(0);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.getByText(/RFC \d+/)).toHaveCount(0);
  await expect(page.locator("footer")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Shared documentation" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Recent activity" })).toBeVisible();
  await expect(page.locator(".shared .disabled")).toHaveCount(9);
  await expect(page.locator(".shared .disabled").getByText("Coming soon", { exact: true })).toHaveCount(9);
  await expect(page.locator(".activity .activity-item")).toHaveCount(4);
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

test("theme is painted in the head before hydration", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("phoxia-docs-theme", "light"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/_app/immutable/entry/start.*.js", route => route.abort());
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("header derives the active locale from the route", async ({ page }) => {
  await page.goto("/pt-BR");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByLabel("Language")).toContainText("PT-BR");
  await page.getByLabel("Language").click();
  await expect(page.getByRole("link", { name: /Português do Brasil/ })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: /English English/ })).not.toHaveAttribute("aria-current", "page");
});

test("English routes declare en-US", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
});

test("blocked storage does not stop theme hydration or listeners", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new DOMException("blocked", "SecurityError"); };
    Storage.prototype.setItem = () => { throw new DOMException("blocked", "SecurityError"); };
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.getByLabel("Theme").click();
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Language").click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: /English English/ })).toHaveCount(0);
});
