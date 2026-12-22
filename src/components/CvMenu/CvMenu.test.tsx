import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { setMediaQuery } from "../../test/setup";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";
import { CvMenu } from "./CvMenu";

const cvButton = (name = "CV (currículo)") =>
  screen.getByRole("button", { name });
const menuLinks = () => screen.queryAllByRole("link");

function renderMenu(lang: "pt" | "en" = "pt") {
  return renderWithLanguage(
    <>
      <LanguageSwitcher />
      <CvMenu />
      <button type="button">Depois</button>
    </>,
    lang,
  );
}

describe("CvMenu", () => {
  it("começa fechado, sem title no botão", () => {
    renderMenu();
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
    expect(cvButton().hasAttribute("title")).toBe(false);
    expect(menuLinks()).toHaveLength(0);
  });

  it("abre e fecha com clique", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    expect(cvButton().getAttribute("aria-expanded")).toBe("true");
    expect(menuLinks()).toHaveLength(2);

    await user.click(cvButton());
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
  });

  it.each(["{Enter}", " "])("abre pelo teclado com %s", async (key) => {
    const user = userEvent.setup();
    renderMenu();
    cvButton().focus();
    await user.keyboard(key);
    expect(cvButton().getAttribute("aria-expanded")).toBe("true");
  });

  it("lista os dois currículos em português, com idioma do arquivo", async () => {
    const user = userEvent.setup();
    renderMenu("pt");
    await user.click(cvButton());
    const list = screen.getByRole("list");
    const pt = within(list).getByRole("link", {
      name: "Português (BR) (abre em nova guia)",
    });
    const en = within(list).getByRole("link", {
      name: "English (abre em nova guia)",
    });
    expect(pt.getAttribute("href")).toBe("/cv/bianca-shiromoto-cv-pt.pdf");
    expect(pt.getAttribute("lang")).toBe("pt-BR");
    expect(pt.getAttribute("hreflang")).toBe("pt-BR");
    expect(en.getAttribute("href")).toBe("/cv/bianca-shiromoto-cv-en.pdf");
    expect(en.getAttribute("lang")).toBe("en");
    expect(en.getAttribute("hreflang")).toBe("en");
    for (const link of [pt, en]) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
  });

  it("anuncia botão e itens em inglês", async () => {
    const user = userEvent.setup();
    renderMenu("en");
    await user.click(cvButton("CV (resume)"));
    expect(
      screen.getByRole("link", {
        name: "Português (BR) (opens in a new tab)",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("link", { name: "English (opens in a new tab)" }),
    ).toBeDefined();
  });

  it("Tab percorre os itens e, ao sair do menu, fecha", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    await user.tab();
    expect(document.activeElement).toBe(menuLinks()[0]);
    await user.tab();
    expect(document.activeElement).toBe(menuLinks()[1]);
    expect(cvButton().getAttribute("aria-expanded")).toBe("true");

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Depois" }),
    );
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
  });

  it("Esc fecha e devolve o foco ao botão", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    await user.tab();
    await user.keyboard("{Escape}");
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(cvButton());
  });

  it("Esc com o menu fechado não faz nada", async () => {
    const user = userEvent.setup();
    renderMenu();
    cvButton().focus();
    await user.keyboard("{Escape}");
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(cvButton());
  });

  it("clique fora fecha", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    await user.click(document.body);
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
  });

  it("clicar no seletor de idioma fecha o menu e troca o idioma", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(cvButton("CV (resume)").getAttribute("aria-expanded")).toBe("false");
  });

  it("não fecha quando o foco sai sem destino durante um clique dentro do menu", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    const [first] = menuLinks();
    // Safari: o clique no link não dá foco a ele; o botão perde o foco sem destino.
    fireEvent.pointerDown(first!);
    fireEvent.focusOut(cvButton(), { relatedTarget: null });
    expect(menuLinks()).toHaveLength(2);
    fireEvent.pointerUp(first!);
  });

  it("fecha quando o foco sai da página", async () => {
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    act(() => {
      cvButton().blur();
    });
    expect(cvButton().getAttribute("aria-expanded")).toBe("false");
  });

  it("esconde o tooltip com o menu aberto", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    renderMenu();
    const tooltip = within(cvButton()).getByTestId("tooltip");
    await user.hover(cvButton());
    expect(tooltip.getAttribute("data-visible")).toBe("true");
    expect(tooltip.textContent).toBe("Currículo");

    await user.click(cvButton());
    expect(tooltip.getAttribute("data-visible")).toBe("false");
  });

  it("desloca o menu quando passaria da borda direita da tela", async () => {
    const spy = vi
      .spyOn(HTMLUListElement.prototype, "getBoundingClientRect")
      .mockReturnValue({ left: 960, right: 1100 } as DOMRect);
    const user = userEvent.setup();
    renderMenu();
    await user.click(cvButton());
    // 1024 (largura do jsdom) - 8 de margem - 1100 = -84
    expect(screen.getByRole("list").style.getPropertyValue("--shift-x")).toBe(
      "-84px",
    );
    spy.mockRestore();
  });

  it("não tem violações de acessibilidade fechado nem aberto", async () => {
    const user = userEvent.setup();
    const { container } = renderMenu();
    await expectNoAxeViolations(container);
    await user.click(cvButton());
    await expectNoAxeViolations(container);
  });
});
