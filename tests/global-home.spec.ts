import { expect, test } from "@playwright/test";

test("serves typography without remote font requests", async ({ page }) => {
  const remoteFonts: string[] = [];
  page.on("request", (request) => {
    if (/fonts\.googleapis|fonts\.gstatic/.test(request.url())) remoteFonts.push(request.url());
  });
  await page.goto("/");
  expect(remoteFonts).toEqual([]);
  await expect(page.locator("body")).toHaveCSS("font-family", /Geist/);
});

test("global Docs has products but no global version", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Phoxia • Docs");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Documentation");
  await expect(page.getByRole("link", { name: /Phoxia Kit/ })).toHaveAttribute("href", "/kit");
  await expect(page.locator(".product")).toHaveCount(4);
  await expect(page.locator(".product .metadata")).toHaveCount(4);
  await expect(page.getByText("2 documented", { exact: true })).toBeVisible();
  await expect(page.getByText("Available", { exact: true })).toHaveCount(2);
  await expect(page.getByText("Planned", { exact: true })).toHaveCount(4);
  await expect(page.getByRole("link", { name: /Phoxia Auditlog/ })).toHaveAttribute("href", "/auditlog");
  await expect(page.locator("main")).not.toContainText(/Phoxia ID|Phoxia Archive/);
  await expect(page.getByLabel("Product version")).toHaveCount(0);
  const search = page.getByRole("button", { name: "Search in Phoxia Docs" });
  await expect(search).toBeVisible();
  await expect(search).toHaveAttribute("data-search-open", "");
  await expect(search.locator("kbd")).toHaveText("⌘K");
  await expect(page.locator("main [data-search-open]")).toHaveCount(0);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.getByText(/RFC \d+/)).toHaveCount(0);
  await expect(page.locator("footer")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Shared documentation" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Recent activity" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Getting started with Phoxia" })).toHaveAttribute("href", "/getting-started");
  await expect(page.getByRole("link", { name: /Contributing/ })).toHaveAttribute("href", "/contributing");
  await expect(page.getByRole("link", { name: /Support and troubleshooting/ })).toHaveAttribute("href", "/support");
  await expect(page.getByRole("link", { name: /Public RFCs/ })).toHaveAttribute("href", "/rfcs");
  await expect(page.locator(".activity > .activity-item")).toHaveCount(4);
  await expect(page.getByText("Show all", { exact: true })).toBeVisible();
  await expect(page.locator(".activity")).toContainText("Kit v1.0.2");
});

test("global home exposes the search trigger and lists only catalog products as available", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Search in Phoxia Docs" })).toHaveAttribute("data-search-open", "");
  await expect(page.locator(".product:not(.planned)")).toHaveCount(2);
});

test("desktop search is centered and product badges center their labels", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const box = await page.getByRole("button", { name: "Search in Phoxia Docs" }).boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(440);
  expect(Math.abs(box!.x + box!.width / 2 - 720)).toBeLessThanOrEqual(2);
  for (const badge of await page.locator(".product-title span").all()) {
    await expect(badge).toHaveCSS("display", "flex");
    await expect(badge).toHaveCSS("align-items", "center");
  }
});

test("recent activity links to a complete localized activity index", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Show all" })).toHaveAttribute("href", "/activity");
  await page.getByRole("link", { name: "Show all" }).click();
  await expect(page).toHaveURL(/\/activity$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Recent activity");
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(4);
  await expect(page.locator(".activity-list")).toContainText("Auditlog v0.1.0");
  await page.goto("/pt-BR");
  await expect(page.getByRole("link", { name: "Mostrar tudo" })).toHaveAttribute("href", "/pt-BR/activity");
});

test("activity supports local search and release or RFC filtering", async ({ page }) => {
  await page.goto("/activity");
  const search = page.getByRole("searchbox", { name: "Search activity" });
  const type = page.getByRole("combobox", { name: "Type" });
  await expect(type.locator("option")).toHaveText(["All activity", "Releases", "RFCs"]);
  await search.fill("Auditlog");
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(1);
  await expect(page.locator(".activity-item .type-badge")).toHaveText("release");
  await search.fill("");
  await type.selectOption("rfc");
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(0);
  await expect(page.getByText("No activity matches these filters.")).toBeVisible();
});

test("activity type is a right-aligned badge", async ({ page }) => {
  await page.goto("/activity");
  const item = page.locator(".activity-item").first();
  const title = await item.locator("strong").boundingBox();
  const badge = await item.locator(".type-badge").boundingBox();
  expect(badge!.x).toBeGreaterThan(title!.x);
});

test("search opens from keyboard and navigates public results", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('dialog[aria-label="Search documentation"]')).toHaveAttribute("data-ready", "true");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search documentation" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("searchbox").fill("project configuration");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/project-configuration$/);
});

test("placeholder routes are deployable", async ({ page }) => {
  for (const path of ["/kit", "/pt-BR"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  }
});

test("menus expose selection and close with Escape or outside click", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Language").click();
  await expect(page.getByRole("link", { name: "English", exact: true })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: "English", exact: true })).toHaveCount(0);

  await page.getByLabel("Theme").click();
  await expect(page.getByRole("button", { name: "System", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.locator("main").click({ position: { x: 1, y: 1 } });
  await expect(page.getByRole("button", { name: "System", exact: true })).toHaveCount(0);
});

test("theme validates storage and follows system changes", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("phoxia-docs-theme", "broken"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("phoxia-docs-theme"))).toBe("system");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("theme is painted in the head before hydration", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("phoxia-docs-theme", "light"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/_app/immutable/entry/start.*.js", route => route.abort());
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("header derives the active locale from the route", async ({ page }) => {
  await page.goto("/pt-BR");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByLabel("Language")).toContainText("PT-BR");
  await page.getByLabel("Language").click();
  await expect(page.getByRole("link", { name: "Português", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "English", exact: true })).not.toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Documentação");
});

test("English routes declare en-US", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
});

test("blocked storage does not stop theme hydration or listeners", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new DOMException("blocked", "SecurityError"); };
    Storage.prototype.setItem = () => { throw new DOMException("blocked", "SecurityError"); };
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.getByLabel("Theme").click();
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Language").click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: "English", exact: true })).toHaveCount(0);
});

test("getting started is a real localized route", async ({ page }) => {
  await page.goto("/getting-started");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Getting started with Phoxia");
  await expect(page.getByRole("link", { name: /Start with Phoxia Kit/ })).toHaveAttribute("href", "/kit");
  await page.goto("/pt-BR/getting-started");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Começando com a Phoxia");
  await expect(page.getByRole("link", { name: /Começar com o Phoxia Kit/ })).toHaveAttribute("href", "/pt-BR/kit");
});

test("shared guides are localized public routes", async ({ page }) => {
  for (const [path, heading] of [
    ["/contributing", "Contributing to Phoxia Docs"],
    ["/support", "Support and troubleshooting"],
    ["/pt-BR/contributing", "Como contribuir com a Phoxia Docs"],
    ["/pt-BR/support", "Suporte e solução de problemas"]
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
  await page.goto("/support");
  await expect(page.getByRole("link", { name: /private vulnerability reporting/i })).toHaveAttribute("href", /security\/advisories/);
});

test("every Shared Documentation destination returns to localized Docs", async ({ page }) => {
  for (const [path, href, name] of [
    ["/getting-started", "/", "Back to Docs"],
    ["/rfcs", "/", "Back to Docs"],
    ["/contributing", "/", "Back to Docs"],
    ["/support", "/", "Back to Docs"],
    ["/pt-BR/getting-started", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/rfcs", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/contributing", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/support", "/pt-BR", "Voltar para a documentação"]
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole("link", { name })).toHaveAttribute("href", href);
  }
});

test("getting started uses labeled product choices and decorative Lucide icons", async ({ page }) => {
  await page.goto("/getting-started");
  await expect(page.locator(".choices svg")).toHaveCount(2);
  await expect(page.locator(".principles svg")).toHaveCount(3);
  await expect(page.locator("main svg[aria-hidden='true']")).toHaveCount(5);
});

test("search and utility controls fit the narrowest supported viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await expect(page.locator('dialog[aria-label="Search documentation"]')).toHaveAttribute("data-ready", "true");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search documentation" });
  const box = await dialog.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  expect(await dialog.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
  const shortButtons = await dialog.locator("button").evaluateAll((buttons) => buttons.filter((button) => { const box = button.getBoundingClientRect(); return box.width && box.height < 44; }).map((button) => button.textContent));
  expect(shortButtons).toEqual([]);
});
