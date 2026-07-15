import { expect, test } from "@playwright/test";

test("Quick Start is a truthful read-only ten-step plan", async ({ page }) => {
  await page.goto("/kit/quickstart");
  await expect(page).toHaveTitle("Phoxia • Kit Quick Start");
  await expect(page.locator(".version")).toHaveText("Kit v1.0.2");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plan your Phoxia DevKit setup");
  await expect(page.locator(".step")).toHaveCount(10);
  await expect(page.getByText("Nothing runs in this browser. Run this command locally.", { exact: true })).toBeVisible();
  await expect(page.getByText(".phoxia/backups/", { exact: true })).toBeVisible();
  await expect(page.locator(".command code")).toHaveText("npx @phoxia/devkit init");
  await expect(page.locator("main")).not.toContainText(/--home|--authoritative|--strict-plugins|--enable-layer/);
  await page.goto("/kit/1.0.0/quick-start");
  await expect(page.locator(".version")).toHaveText("Kit v1.0.0");
});

test("documented choices update only supported flags and reset", async ({ page }) => {
  await page.goto("/kit/quickstart");
  await page.getByRole("button", { name: "Customize" }).click();
  const plan = page.locator(".plan");
  const planWidth = (await plan.boundingBox())!.width;
  await page.getByRole("button", { name: "Codex only" }).click();
  await page.getByRole("button", { name: "Work", exact: true }).click();
  await page.getByRole("button", { name: "Update managed configuration" }).click();
  await page.getByRole("button", { name: "Vendor skills locally" }).click();
  await expect(page.locator(".command code")).toHaveText("npx @phoxia/devkit init --targets codex --profile work --mode update --vendor-skills");
  const command = page.locator(".command code");
  expect(await command.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  expect((await plan.boundingBox())!.width).toBeCloseTo(planWidth, 0);
  await page.getByRole("button", { name: "Reset plan" }).click();
  await expect(page.locator(".command code")).toHaveText("npx @phoxia/devkit init");
});

test("recommended and customize share one truthful command plan", async ({ page }) => {
  await page.goto("/kit/1.0.2/quick-start");
  await expect(page.getByRole("button", { name: "Recommended" })).toHaveAttribute("aria-pressed", "true");
  const impact = page.locator(".impact-review");
  for (const label of ["Create", "Update", "Preserve", "Remove", "Backup"]) await expect(impact).toContainText(label);
  await page.getByRole("button", { name: "Customize" }).click();
  await page.getByRole("button", { name: "Codex only" }).click();
  await expect(page.locator(".command code")).toContainText("--targets codex");
});

test("clipboard failure selects the command without claiming it was copied", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("blocked")) } }));
  await page.goto("/kit/quickstart");
  const copy = page.getByRole("button", { name: "Copy command" });
  expect((await copy.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await copy.click();
  await expect(copy).toHaveText("Selected");
  await expect(copy).not.toHaveText("Copied");
  await expect(page.getByRole("status")).toContainText("Command selected");
  await expect.poll(() => page.evaluate(() => getSelection()?.toString())).toBe("npx @phoxia/devkit init");
});

test("copy confirmation and live status reset together", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.resolve() } }));
  await page.goto("/kit/quickstart");
  const copy = page.getByRole("button", { name: "Copy command" });
  await copy.click();
  await expect(copy).toHaveText("Copied");
  await expect(page.getByRole("status")).toHaveText("Command copied.");
  await expect(copy).toHaveText("Copy", { timeout: 2500 });
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("mobile plan and summary flow vertically", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile layout contract");
  await page.goto("/kit/quickstart");
  await expect(page.locator(".quick-layout")).toHaveCSS("display", "flex");
  await expect(page.locator(".quick-layout")).toHaveCSS("flex-direction", "column");
});

test("Portuguese Quick Start translates controls without changing the real command", async ({ page }) => {
  await page.goto("/pt-BR/kit/1.0.2/quick-start");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Planeje a configuração do Phoxia DevKit");
  await page.getByRole("button", { name: "Personalizar" }).click();
  await expect(page.getByRole("button", { name: "Somente Codex" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Redefinir plano" })).toBeVisible();
  await expect(page.locator(".command code")).toHaveText("npx @phoxia/devkit init");
});

test("narrow Quick Start controls remain reachable without sticky overlap", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/kit/quickstart");
  await expect(page.locator(".plan")).toHaveCSS("position", "static");
  for (const button of await page.locator(".experience button").all()) expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("Quick Start returns to the referring Docs page", async ({ page }, testInfo) => {
  await page.goto("/kit/1.0.2/installation");
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open documentation navigation" }).click();
  await page.getByRole("link", { name: "Quick Start", exact: true }).click();
  const back = page.getByRole("link", { name: "Back to Kit docs" });
  await expect(back).toHaveAttribute("href", "/kit/1.0.2/installation");
  await back.click();
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/installation$/);
});

test("direct Quick Start visits use the versioned Kit home fallback", async ({ page }) => {
  await page.goto("/kit/1.0.0/quick-start");
  await expect(page.getByRole("link", { name: "Back to Kit docs" })).toHaveAttribute("href", "/kit/1.0.0");
  await page.goto("/pt-BR/kit/1.0.2/quick-start");
  await expect(page.getByRole("link", { name: "Voltar para a documentação do Kit" })).toHaveAttribute("href", "/pt-BR/kit/1.0.2");
});
