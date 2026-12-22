import { expect, test, type Locator, type Page } from "@playwright/test";

test.use({ locale: "pt-BR" });

// Sem depender da rede: GitHub e LinkedIn respondem com uma página local, inclusive
// nas guias novas (a rota vale para o contexto inteiro).
test.beforeEach(async ({ context }) => {
  await context.route(
    /^https:\/\/(github\.com|www\.linkedin\.com)\//,
    (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><title>externo</title>",
      }),
  );
});

const github = (page: Page) =>
  page.getByRole("link", { name: "GitHub (abre em nova guia)" });
const linkedin = (page: Page) =>
  page.getByRole("link", { name: "LinkedIn (abre em nova guia)" });
const cvButton = (page: Page) =>
  page.getByRole("button", { name: "CV (currículo)" });
const tooltipOf = (locator: Locator) => locator.getByTestId("tooltip");

async function expectInsideViewport(page: Page, locator: Locator) {
  const box = await locator.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width);
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height);
}

test.describe("abre em nova guia e o site continua aberto", () => {
  for (const [label, locate] of [
    ["GitHub", github],
    ["LinkedIn", linkedin],
  ] as const) {
    test(label, async ({ page, context }) => {
      await page.goto("/");
      const [opened] = await Promise.all([
        context.waitForEvent("page"),
        locate(page).click(),
      ]);
      await opened.close();
      expect(new URL(page.url()).pathname).toBe("/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  for (const name of [
    "Português (BR) (abre em nova guia)",
    "English (abre em nova guia)",
  ]) {
    test(`currículo: ${name}`, async ({ page, context }) => {
      await page.goto("/");
      await cvButton(page).click();
      const [opened] = await Promise.all([
        context.waitForEvent("page"),
        page.getByRole("link", { name }).click(),
      ]);
      await opened.close();
      expect(new URL(page.url()).pathname).toBe("/");
    });
  }
});

test("GitHub, LinkedIn e CV aparecem sem rolar", async ({ page }) => {
  await page.goto("/");
  for (const locator of [github(page), linkedin(page), cvButton(page)]) {
    await expectInsideViewport(page, locator);
  }
});

test("os dois PDFs do currículo estão disponíveis", async ({ request }) => {
  for (const file of ["pt", "en"]) {
    const response = await request.get(`/cv/bianca-shiromoto-cv-${file}.pdf`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
});

test("menu do CV pelo teclado: abre, percorre e fecha com Esc", async ({
  page,
}) => {
  await page.goto("/");
  await linkedin(page).focus();
  await page.keyboard.press("Tab");
  await expect(cvButton(page)).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(cvButton(page)).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Português (BR) (abre em nova guia)" }),
  ).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(cvButton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(cvButton(page)).toBeFocused();
});

test.describe("tooltip", () => {
  test("aparece com o ponteiro e some com Esc", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "precisa de hover");
    await page.goto("/");
    const tooltip = tooltipOf(github(page));
    await expect(tooltip).toBeHidden();

    await github(page).hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText("GitHub");

    // O ponteiro pode passar para o tooltip sem fechá-lo.
    await tooltip.hover();
    await expect(tooltip).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(tooltip).toBeHidden();
  });

  test("aparece com o foco do teclado e some com Esc sem mover o foco", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "English", exact: true }).focus();
    await page.keyboard.press("Tab");
    await expect(github(page)).toBeFocused();
    await expect(tooltipOf(github(page))).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(tooltipOf(github(page))).toBeHidden();
    await expect(github(page)).toBeFocused();
  });

  test("o toque não mostra o tooltip", async ({ page, context }, info) => {
    test.skip(info.project.name !== "mobile", "só em tela de toque");
    await page.goto("/");
    const [opened] = await Promise.all([
      context.waitForEvent("page"),
      github(page).tap(),
    ]);
    await opened.close();
    await expect(tooltipOf(github(page))).toBeHidden();
  });
});

test.describe("em 320×640", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test("tooltips e menu aberto ficam inteiros na tela", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "English", exact: true }).focus();
    for (const locator of [github(page), linkedin(page), cvButton(page)]) {
      await page.keyboard.press("Tab");
      await expect(locator).toBeFocused();
      await expect(tooltipOf(locator)).toBeVisible();
      await expectInsideViewport(page, tooltipOf(locator));
    }

    await page.keyboard.press("Enter");
    await expectInsideViewport(page, page.getByRole("list"));
  });
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("mostra a mensagem nos dois idiomas e os links", async ({ page }) => {
    await page.goto("/");
    // A busca por texto do Playwright ignora o conteúdo de <noscript>.
    const pt = page.locator('noscript p[lang="pt-BR"]');
    const en = page.locator('noscript p[lang="en"]');
    await expect(pt).toBeVisible();
    await expect(pt).toContainText("Este site precisa de JavaScript.");
    await expect(en).toBeVisible();
    await expect(en).toContainText("This site needs JavaScript.");
    await expect(page.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(page.getByRole("link", { name: "LinkedIn" })).toBeVisible();
  });
});
