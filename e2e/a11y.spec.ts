import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  const violations = results.violations.map(
    (v) =>
      `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
  );
  expect(violations).toEqual([]);
}

for (const [locale, cvName] of [
  ["pt-BR", "CV (currículo)"],
  ["en-US", "CV (resume)"],
] as const) {
  test.describe(`acessibilidade em ${locale}`, () => {
    test.use({ locale, reducedMotion: "reduce" });

    test("página inicial sem violações", async ({ page }) => {
      await page.goto("/");
      await expectNoViolations(page);
    });

    test("menu do CV aberto sem violações", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: cvName }).click();
      await expect(page.getByRole("list")).toBeVisible();
      await expectNoViolations(page);
    });

    test("seletor preso no topo sem violações", async ({ page }, info) => {
      test.skip(
        info.project.name !== "mobile",
        "só o celular tem uma segunda tela nesta feature",
      );
      await page.goto("/");
      await page.evaluate(() =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "instant",
        }),
      );
      await expect(page.getByRole("banner")).toHaveAttribute(
        "data-pinned",
        "true",
      );
      await expectNoViolations(page);
    });
  });
}
