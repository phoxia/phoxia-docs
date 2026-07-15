import { expect, test } from "@playwright/test";

test("Kit home exposes all real documentation", async ({ page }, testInfo) => {
  await page.goto("/kit");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2$/);
  await expect(page).toHaveTitle("Phoxia • Kit");
  await expect(page.getByRole("heading", { level: 1, name: "Build with project context" })).toBeVisible();
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const scope = testInfo.project.name === "mobile" ? page.getByRole("dialog", { name: "Documentation navigation" }) : page.locator(".layout > aside");
  const nav = scope.getByRole("navigation", { name: "Kit documentation" });
  await expect(nav.locator(".article-link")).toHaveCount(24);
  await expect(nav.getByRole("link", { name: "Command reference", exact: true })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Skills reference", exact: true })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Installation", exact: true })).toHaveAttribute("href", "/kit/1.0.2/installation");
});

test("product home groups published documents and keeps a real beginner path", async ({ page }) => {
  await page.goto("/kit/1.0.2");
  await expect(page.locator(".path li")).toHaveCount(4);
  await expect(page.locator(".section-summary")).toHaveCount(6);
  await expect(page.locator("a[href='#']")).toHaveCount(0);
});

test("article renders sanitized Markdown and accessible copy", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  await expect(page).toHaveTitle("Phoxia • Installation");
  await expect(page.getByRole("heading", { level: 1, name: "Installation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy code" }).first()).toBeVisible();
  await expect(page.locator("article script")).toHaveCount(0);
});

test("articles expose provenance, public source and truthful feedback links", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  await expect(page.locator(".article-meta")).toContainText("v1.0.2");
  await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute("href", /github\.com\/phoxia\/phoxia-docs\/blob\/main/);
  await expect(page.getByRole("link", { name: "Report issue" })).toHaveAttribute("href", /github\.com\/phoxia\/phoxia-docs\/issues\/new/);
});

test("Portuguese article route renders its exact translation", async ({ page }) => {
  await page.goto("/pt-BR/kit/1.0.2/installation");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1, name: "Instalação" })).toBeVisible();
});

test("Portuguese Kit index is deployable and keeps localized article links", async ({ page }) => {
  const response = await page.goto("/pt-BR/kit");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/pt-BR\/kit\/1\.0\.2$/);
  await expect(page).toHaveTitle("Phoxia • Kit");
  await expect(page.locator('main a[href="/pt-BR/kit/1.0.2/installation"]').first()).toContainText("Instalação");
});

test("left navigation version and header locale controls preserve the article", async ({ page }, testInfo) => {
  await page.goto("/kit/1.0.1/installation");
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const scope = testInfo.project.name === "mobile" ? page.getByRole("dialog", { name: "Documentation navigation" }) : page.locator(".docs-layout > .left");
  const nav = scope.getByRole("navigation", { name: "Kit documentation" });
  const version = nav.getByLabel("Product version");
  await expect(version).toContainText("v1.0.1");
  await version.click();
  await expect(nav.locator(".version-picker .context-menu a")).toHaveText(["v1.0.2latest", "v1.0.1", "v1.0.0"]);
  await nav.getByRole("link", { name: "v1.0.2", exact: true }).click();
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/installation$/);
  await page.getByLabel("Language").click();
  await page.getByRole("link", { name: "Português", exact: true }).click();
  await expect(page).toHaveURL(/\/pt-BR\/kit\/1\.0\.2\/installation$/);
});

test("sidebar stacks product before version and preserves valid article paths", async ({ page }, testInfo) => {
  await page.goto("/kit/1.0.2/installation");
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const scope = testInfo.project.name === "mobile" ? page.getByRole("dialog", { name: "Documentation navigation" }) : page.locator(".docs-layout > .left");
  const nav = scope.getByRole("navigation", { name: "Kit documentation" });
  const selectors = nav.locator(".context-selectors details");
  await expect(selectors).toHaveCount(2);
  await expect(selectors.nth(0)).toContainText("Kit");
  await expect(selectors.nth(1)).toContainText("v1.0.2");
  await expect(nav.locator('.product-picker a', { hasText: "Auditlog" })).toHaveAttribute("href", "/auditlog/0.1.0");
  await expect(nav.locator('.version-picker a', { hasText: "v1.0.1" })).toHaveAttribute("href", "/kit/1.0.1/installation");
});

test("product and version selectors close outside, between controls and after selection", async ({ page }, testInfo) => {
  await page.goto("/kit/1.0.2/installation");
  if (testInfo.project.name === "mobile") await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const scope = testInfo.project.name === "mobile" ? page.getByRole("dialog", { name: "Documentation navigation" }) : page.locator(".docs-layout > .left");
  const nav = scope.getByRole("navigation", { name: "Kit documentation" });
  const product = nav.locator(".product-picker");
  const version = nav.locator(".version-picker");

  await product.locator("summary").click();
  await expect(product).toHaveAttribute("open", "");
  await version.locator("summary").click();
  await expect(product).not.toHaveAttribute("open", "");
  await expect(version).toHaveAttribute("open", "");

  await nav.locator("section p").first().click();
  await expect(version).not.toHaveAttribute("open", "");
  await version.locator("summary").click();
  const selectedVersion = version.locator('a[aria-current="page"]');
  await selectedVersion.evaluate((link) => link.addEventListener("click", (event) => event.preventDefault()));
  await selectedVersion.click();
  if (testInfo.project.name === "mobile") await expect(scope).toBeHidden();
  else await expect(version).not.toHaveAttribute("open", "");
});

test("table of contents remains available in a collapsible control", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop", "desktop uses the sticky table of contents");
  await page.goto("/kit/1.0.2/installation");
  const toc = page.locator("details").filter({ hasText: "On this page" });
  await expect(toc).toBeVisible();
  expect((await toc.locator("summary").boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await toc.locator("summary").click();
  await expect(toc.getByRole("link", { name: "Examples" })).toBeVisible();
});

test("clipboard failure selects code and announces a manual action", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("denied")) } }));
  await page.goto("/kit/1.0.2/installation");
  const copy = page.getByRole("button", { name: "Copy code" }).first();
  await copy.click();
  await expect(page.getByRole("status")).toContainText("Press Ctrl+C or Command+C");
  await expect.poll(() => page.evaluate(() => getSelection()?.toString().includes("~/.claude"))).toBe(true);
  await expect(copy).toHaveText("Copy", { timeout: 2500 });
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("code starts at the top and copy stays in the header corner", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  const block = page.locator(".code-block").first();
  const pre = await block.locator("pre").boundingBox();
  const code = await block.locator("pre code").boundingBox();
  const header = await block.locator(".code-header").boundingBox();
  const copy = await block.getByRole("button", { name: "Copy code" }).boundingBox();
  expect(code!.y - pre!.y).toBeLessThanOrEqual(16);
  expect(header!.x + header!.width - copy!.x - copy!.width).toBeLessThanOrEqual(16);
});

test("mobile documentation navigation opens in a drawer", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-only navigation contract");
  await page.goto("/kit/1.0.2/installation");
  await expect(page.getByRole("button", { name: "Open documentation navigation" })).toBeVisible();
  await expect(page.locator(".docs-layout > .left")).toBeHidden();
  await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const drawer = page.getByRole("dialog", { name: "Documentation navigation" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByLabel("Product", { exact: true })).toContainText("Kit");
  await expect(drawer.getByLabel("Product version")).toContainText("v1.0.2");
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
});

test("latest aliases resolve dynamically and preserve locale and article", async ({ page }) => {
  await page.goto("/kit/latest");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2$/);
  await page.goto("/kit/latest/installation");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/installation$/);
  await page.goto("/pt-BR/auditlog/latest");
  await expect(page).toHaveURL(/\/pt-BR\/auditlog\/0\.1\.0$/);
});

test("archived product versions expose a stable-version action", async ({ page }) => {
  await page.goto("/kit/1.0.0/installation");
  const notice = page.getByRole("status");
  await expect(notice).toContainText("archived", { ignoreCase: true });
  await expect(notice.getByRole("link", { name: /v1\.0\.2/ })).toHaveAttribute("href", "/kit/1.0.2/installation");
});

test("documentation shell follows the desktop, tablet and mobile layout contract", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/kit/1.0.2/installation");
  expect((await page.locator(".docs-layout > .left").boundingBox())?.width).toBeCloseTo(258, 0);
  await expect(page.locator(".docs-layout > .right")).toBeVisible();

  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(page.locator(".docs-layout > .right")).toBeHidden();
  await expect(page.locator(".docs-layout > .left")).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".docs-layout > .left")).toBeHidden();
  await page.getByRole("button", { name: "Open documentation navigation" }).click();
  const drawer = page.getByRole("dialog", { name: "Documentation navigation" });
  await expect(drawer.locator(".context-selectors details")).toHaveCount(2);
});

test("latest Skills guide explains every skill and links to exact behavior", async ({ page }) => {
  await page.goto("/kit/1.0.2/how-to-use-skills");
  await expect(page.getByRole("heading", { level: 2, name: "Choose a core skill" })).toBeVisible();
  await expect(page.locator("article table tbody tr td:first-child code")).toHaveCount(10);
  const exactBehavior = page.getByRole("link", { name: "Exact behavior" }).first();
  await expect(exactBehavior).toHaveAttribute("href", "/kit/1.0.2/skills-reference#phoxia-devkit");
  await exactBehavior.click();
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/skills-reference#phoxia-devkit$/);
  await expect(page.getByRole("heading", { level: 3, name: "phoxia-devkit" })).toBeVisible();
});

test("latest Governance guide is scannable while its archived revision stays immutable", async ({ page }) => {
  await page.goto("/kit/1.0.2/rfc-governance");
  await expect(page.getByRole("columnheader", { name: "Applies when" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "RFC analysis" })).toBeVisible();

  await page.goto("/kit/1.0.1/rfc-governance");
  await expect(page.getByRole("columnheader", { name: "Applies when" })).toHaveCount(0);
  await expect(page.locator("article")).toContainText("Draft RFCs have a slug and no number.");
});

test("latest Project lifecycle starts with a chooser while its archive preserves the original flow", async ({ page }) => {
  await page.goto("/kit/1.0.2/project-lifecycle");
  await expect(page.getByRole("heading", { level: 2, name: "Choose a workflow" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Project flow" })).toHaveAttribute("href", "/kit/1.0.2/workflow-reference#project-flow");

  await page.goto("/kit/1.0.1/project-lifecycle");
  await expect(page.getByRole("heading", { level: 2, name: "Choose a workflow" })).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 2, name: "Brainstorm" })).toBeVisible();
});

test("Portuguese guided Skills route keeps its localized reference path", async ({ page }) => {
  await page.goto("/pt-BR/kit/1.0.2/how-to-use-skills");
  await expect(page.getByRole("heading", { level: 2, name: "Escolha uma skill principal" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Comportamento exato" }).first()).toHaveAttribute(
    "href",
    "/pt-BR/kit/1.0.2/skills-reference#phoxia-devkit"
  );
});

test("guided tables stay readable inside their own narrow-screen scroller", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/kit/1.0.2/how-to-use-skills");
  const scroller = page.locator("article .table-scroll").first();
  await expect(scroller).toBeVisible();
  expect(await scroller.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
