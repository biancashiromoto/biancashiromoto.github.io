import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { messages } from "../../i18n/messages";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { Bio } from "./Bio";

describe("Bio", () => {
  it.each([
    ["pt", "Sobre mim"],
    ["en", "About me"],
  ] as const)(
    "em %s mostra os dois parágrafos numa região nomeada",
    async (lang, name) => {
      const { container } = renderWithLanguage(<Bio />, lang);
      const region = screen.getByRole("region", { name });
      expect(region.textContent).toContain(messages[lang].bio[0]);
      expect(region.textContent).toContain(messages[lang].bio[1]);
      await expectNoAxeViolations(container);
    },
  );

  it("pode receber foco programático, mas fica fora da ordem de Tab", () => {
    renderWithLanguage(<Bio />);
    const region = screen.getByRole("region", { name: "Sobre mim" });
    expect(region.getAttribute("tabindex")).toBe("-1");
    region.focus();
    expect(document.activeElement).toBe(region);
  });
});
