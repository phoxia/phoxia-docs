import { expect, test } from "@playwright/test";

test("Kit home exposes all real documentation", async ({ page }) => {
  await page.goto("/kit");
  await expect(page).toHaveTitle("Phoxia • Kit");
  await expect(page.getByRole("heading", { level: 1, name: "Build with project context" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Kit documentation" }).getByRole("link")).toHaveCount(15);
  await expect(page.getByRole("link", { name: "Installation", exact: true }).first()).toHaveAttribute("href", "/kit/installation");
});

test("article renders sanitized Markdown and accessible copy", async ({ page }) => {
  await page.goto("/kit/installation");
  await expect(page).toHaveTitle("Phoxia • Installation");
  await expect(page.getByRole("heading", { level: 1, name: "Installation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy code" }).first()).toBeVisible();
  await expect(page.locator("article script")).toHaveCount(0);
});

test("Portuguese article route declares and explains English fallback", async ({ page }) => {
  await page.goto("/pt-BR/kit/installation");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("status")).toContainText("Exibindo a versão em inglês");
  await expect(page.getByRole("heading", { level: 1, name: "Installation" })).toBeVisible();
});

test("Portuguese Kit index is deployable and keeps localized article links", async ({ page }) => {
  const response = await page.goto("/pt-BR/kit");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Phoxia • Kit");
  await expect(page.getByRole("status")).toContainText("Exibindo a documentação em inglês");
  await expect(page.getByRole("link", { name: "Installation", exact: true }).first()).toHaveAttribute("href", "/pt-BR/kit/installation");
});

test("table of contents remains available in a collapsible control", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop", "desktop uses the sticky table of contents");
  await page.goto("/kit/installation");
  const toc = page.locator("details").filter({ hasText: "On this page" });
  await expect(toc).toBeVisible();
  expect((await toc.locator("summary").boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await toc.locator("summary").click();
  await expect(toc.getByRole("link", { name: "Examples" })).toBeVisible();
});

test("clipboard failure selects code and announces a manual action", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("denied")) } }));
  await page.goto("/kit/installation");
  const copy = page.getByRole("button", { name: "Copy code" }).first();
  await copy.click();
  await expect(page.getByRole("status")).toContainText("Press Ctrl+C or Command+C");
  await expect.poll(() => page.evaluate(() => getSelection()?.toString().includes("~/.claude"))).toBe(true);
  await expect(copy).toHaveText("Copy", { timeout: 2500 });
  await expect(page.getByRole("status")).toHaveCount(0);
});
