import { expect, test } from "@playwright/test";
test("404 offers a localized route back home", async ({ page }) => {
  await page.goto("/missing-page");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  await expect(page.locator("main").getByRole("button", { name: "Search documentation" })).toHaveAttribute("data-search-open", "");
  await page.goto("/kit/9.9.9/not-real");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await page.goto("/pt-BR/pagina-inexistente");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
  await expect(page.getByRole("link", { name: "Voltar para o início" })).toHaveAttribute("href", "/pt-BR");
  await expect(page.locator("main").getByRole("button", { name: "Buscar documentação" })).toHaveAttribute("data-search-open", "");
});
