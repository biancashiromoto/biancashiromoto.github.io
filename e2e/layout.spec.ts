import { expect, test, type Locator, type Page } from "@playwright/test";

async function isInFirstViewport(
  page: Page,
  locator: Locator,
): Promise<boolean> {
  const box = await locator.boundingBox();
  const viewport = page.viewportSize();
  if (!box || !viewport) return false;
  return box.y >= 0 && box.y + box.height <= viewport.height;
}

test.describe("primeira tela", () => {
  test.use({ locale: "pt-BR" });

  test("mostra nome e cargo sem rolar; no computador a bio também", async ({
    page,
  }, info) => {
    await page.goto("/");
    const name = page.getByRole("heading", {
      level: 1,
      name: "Bianca Shiromoto",
    });
    const role = page.getByText("Desenvolvedora Front-end", { exact: true });
    const bio = page.getByRole("region", { name: "Sobre mim" });

    expect(await isInFirstViewport(page, name)).toBe(true);
    expect(await isInFirstViewport(page, role)).toBe(true);

    if (info.project.name === "desktop") {
      expect(await isInFirstViewport(page, bio)).toBe(true);
    } else {
      const box = await bio.boundingBox();
      expect(box?.y ?? 0).toBeGreaterThanOrEqual(
        page.viewportSize()?.height ?? 0,
      );
    }
  });
});

test.describe("320px de largura", () => {
  test.use({ viewport: { width: 320, height: 640 }, locale: "pt-BR" });

  test("não tem rolagem horizontal", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe("movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });

  test("mostra o nome completo sem animação", async ({ page }) => {
    await page.goto("/");
    const typed = page.getByRole("heading", { level: 1 }).locator("span span");
    const style = await typed.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        animation: cs.animationName,
        width: el.getBoundingClientRect().width,
      };
    });
    expect(style.animation).toBe("none");
    expect(style.width).toBeGreaterThan(100);
  });
});

test("se a imagem do notebook não carregar, não sobra espaço vazio", async ({
  page,
}) => {
  await page.route("**/notebook*.jpg", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByTestId("laptop")).toHaveCount(0);
});
