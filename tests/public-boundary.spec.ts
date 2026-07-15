import { expect, test } from "@playwright/test";

test("public RFC index uses the Docs shell and truthful empty state", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page).toHaveTitle("Phoxia • RFCs");
  await expect(page.getByRole("heading", { name: "Requests for Comments" })).toBeVisible();
  await expect(page.getByText("No public RFCs have been published yet.")).toBeVisible();
  await expect(page.locator("body")).not.toContainText(/private|vault|RFC-\d+|file:\/\//i);
});

test("Portuguese public RFC index preserves locale", async ({ page }) => {
  await page.goto("/pt-BR/rfcs");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Solicitações de Comentários");
  await expect(page.getByText("Nenhuma RFC pública foi publicada ainda.")).toBeVisible();
  await page.getByRole("button", { name: "Language" }).click();
  await expect(page.getByRole("link", { name: "English" })).toHaveAttribute("href", "/rfcs");
});
