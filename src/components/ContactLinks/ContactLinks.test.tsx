import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { setMediaQuery } from "../../test/setup";
import { ContactLinks } from "./ContactLinks";

describe("ContactLinks", () => {
  it("anuncia GitHub e LinkedIn com o aviso de nova guia em português", () => {
    renderWithLanguage(<ContactLinks />, "pt");
    const github = screen.getByRole("link", {
      name: "GitHub (abre em nova guia)",
    });
    const linkedin = screen.getByRole("link", {
      name: "LinkedIn (abre em nova guia)",
    });
    expect(github.getAttribute("href")).toBe(
      "https://github.com/biancashiromoto",
    );
    expect(linkedin.getAttribute("href")).toBe(
      "https://www.linkedin.com/in/bshiromoto/",
    );
  });

  it("anuncia o aviso de nova guia em inglês", () => {
    renderWithLanguage(<ContactLinks />, "en");
    expect(
      screen.getByRole("link", { name: "GitHub (opens in a new tab)" }),
    ).toBeDefined();
    expect(
      screen.getByRole("link", { name: "LinkedIn (opens in a new tab)" }),
    ).toBeDefined();
  });

  it("abre em nova guia, sem acesso à página de origem e sem title", () => {
    renderWithLanguage(<ContactLinks />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
      expect(link.hasAttribute("title")).toBe(false);
    }
  });

  it("mostra o nome e o ícone de nova guia no tooltip, escondido do leitor de tela", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    renderWithLanguage(<ContactLinks />);
    const github = screen.getByRole("link", { name: /^GitHub/ });
    const tooltip = within(github).getByTestId("tooltip");

    await user.hover(github);
    expect(tooltip.getAttribute("data-visible")).toBe("true");
    expect(tooltip.textContent).toBe("GitHub");
    expect(tooltip.querySelector("svg")).not.toBeNull();
    expect(tooltip.getAttribute("aria-hidden")).toBe("true");
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = renderWithLanguage(<ContactLinks />);
    await expectNoAxeViolations(container);
  });
});
