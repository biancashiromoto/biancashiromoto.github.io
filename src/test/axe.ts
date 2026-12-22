import axe from "axe-core";
import { expect } from "vitest";

/**
 * Roda o axe-core no elemento e falha listando as violações.
 * A regra "region" fica de fora nos testes de componente (o componente é renderizado
 * sem os marcos da página); a página inteira é verificada no Playwright.
 */
export async function expectNoAxeViolations(container: Element): Promise<void> {
  const results = await axe.run(container, {
    rules: { region: { enabled: false } },
  });
  const violations = results.violations.map(
    (v) =>
      `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
  );
  expect(violations).toEqual([]);
}
