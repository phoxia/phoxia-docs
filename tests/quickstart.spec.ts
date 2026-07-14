import { expect, test } from "@playwright/test";

test("Quick Start is a truthful read-only ten-step plan", async ({ page }) => {
  await page.goto("/kit/quickstart");
  await expect(page).toHaveTitle("Phoxia • Kit Quick Start");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plan your Phoxia DevKit setup");
  await expect(page.locator(".step")).toHaveCount(10);
  await expect(page.getByText("Nothing runs in this browser. Run this command locally.", { exact: true })).toBeVisible();
  await expect(page.getByText("~/.phoxia-devkit", { exact: true })).toBeVisible();
  await expect(page.locator(".command code")).toHaveText("npx phoxia-devkit init");
  await expect(page.locator("main")).not.toContainText(/--home|--authoritative|--yes|--strict-plugins|--enable-layer/);
});

test("documented choices update only supported flags and reset", async ({ page }) => {
  await page.goto("/kit/quickstart");
  await page.getByRole("button", { name: "Codex only" }).click();
  await page.getByRole("button", { name: "Work", exact: true }).first().click();
  await page.getByRole("button", { name: "No external plugins" }).click();
  await page.getByRole("button", { name: "Português do Brasil" }).click();
  await expect(page.locator(".command code")).toHaveText("npx phoxia-devkit init --targets codex --profiles work --default-profile work --external-plugins none --locale pt-BR");
  await page.getByRole("button", { name: "Reset plan" }).click();
  await expect(page.locator(".command code")).toHaveText("npx phoxia-devkit init");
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
