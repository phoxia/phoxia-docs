import { expect, test } from "@playwright/test";

test("global Docs has products but no global version", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Phoxia • Docs");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Documentation");
  await expect(page.getByRole("link", { name: /Phoxia Kit/ })).toHaveAttribute("href", "/kit");
  await expect(page.getByLabel("Product version")).toHaveCount(0);
});
