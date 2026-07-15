import { expect, test } from "@playwright/test";

test("RFC library reveals no private metadata", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page).toHaveTitle("Phoxia • RFCs");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Coming soon");
  await expect(page.locator("body")).not.toContainText(/RFC-\d+/);
  await expect(page.locator("body")).not.toContainText(/Vault-only|private RFC|file:\/\//i);
});

test("Portuguese RFC placeholder preserves locale", async ({ page }) => {
  await page.goto("/pt-BR/rfcs");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Em breve");
  await page.getByRole("button", { name: "Language" }).click();
  await expect(page.getByRole("link", { name: "English" })).toHaveAttribute("href", "/rfcs");
});
