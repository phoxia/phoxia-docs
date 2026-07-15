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

test("search exposes a truthful no-results state", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page.locator('dialog[aria-label="Search documentation"]')).toHaveAttribute("data-ready", "true");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search documentation" });
  await dialog.getByRole("searchbox").fill("no-public-result-zzzz");
  await expect(dialog.getByText("No results", { exact: true })).toBeVisible();
  await expect(dialog.locator("[role=option]")).toHaveCount(0);
});

test("RFC index keeps only its local search and status controls", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page.getByRole("searchbox", { name: "Filter RFCs" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Status" })).toBeVisible();
  await expect(page.locator("main [data-search-open]")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Search all documentation" })).toHaveCount(0);
});
