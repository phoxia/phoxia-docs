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
