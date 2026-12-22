import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { expectNoAxeViolations } from "./test/axe";
import { renderWithLanguage } from "./test/render";
import { MockIntersectionObserver } from "./test/setup";

describe("App", () => {
  it("tem os marcos banner e main", async () => {
    const { container } = renderWithLanguage(<App />);
    expect(screen.getByRole("banner")).toBeDefined();
    expect(screen.getByRole("main")).toBeDefined();
    await expectNoAxeViolations(container);
  });

  it("segue a ordem de leitura: nome → cargo → bio", () => {
    renderWithLanguage(<App />);
    const name = screen.getByRole("heading", { level: 1 });
    const role = screen.getByText("Desenvolvedora Front-end");
    const bio = screen.getByRole("region", { name: "Sobre mim" });
    expect(
      name.compareDocumentPosition(role) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      role.compareDocumentPosition(bio) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});

describe("ordem do teclado", () => {
  it("segue Português → English → GitHub → LinkedIn → CV → itens do menu → seta", async () => {
    const user = userEvent.setup();
    renderWithLanguage(<App />);
    const expected = [
      screen.getByRole("button", { name: "Português" }),
      screen.getByRole("button", { name: "English" }),
      screen.getByRole("link", { name: "GitHub (abre em nova guia)" }),
      screen.getByRole("link", { name: "LinkedIn (abre em nova guia)" }),
      screen.getByRole("button", { name: "CV (currículo)" }),
      screen.getByRole("button", { name: "Ir para Sobre mim" }),
    ];
    for (const element of expected) {
      await user.tab();
      expect(document.activeElement).toBe(element);
    }
  });

  it("com o menu do CV aberto, os itens entram entre o CV e a seta", async () => {
    const user = userEvent.setup();
    renderWithLanguage(<App />);
    const cv = screen.getByRole("button", { name: "CV (currículo)" });
    await user.click(cv);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Português (BR) (abre em nova guia)" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "English (abre em nova guia)" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Ir para Sobre mim" }),
    );
  });
});

describe("seletor de idioma preso", () => {
  it("prende depois que a primeira tela passa por baixo da faixa e solta ao voltar", () => {
    renderWithLanguage(<App />);
    const banner = screen.getByRole("banner");
    const observer = MockIntersectionObserver.instances.at(-1);
    expect(observer?.options?.rootMargin).toBe("-61px 0px 0px 0px");
    expect(banner.getAttribute("data-pinned")).toBe("false");

    act(() =>
      observer?.trigger({
        isIntersecting: false,
        boundingClientRect: { top: -10 } as DOMRect,
      }),
    );
    expect(banner.getAttribute("data-pinned")).toBe("true");

    act(() =>
      observer?.trigger({
        isIntersecting: true,
        boundingClientRect: { top: 500 } as DOMRect,
      }),
    );
    expect(banner.getAttribute("data-pinned")).toBe("false");
  });

  it("não prende enquanto a primeira tela ainda está abaixo da área visível", () => {
    renderWithLanguage(<App />);
    const observer = MockIntersectionObserver.instances.at(-1);
    act(() =>
      observer?.trigger({
        isIntersecting: false,
        boundingClientRect: { top: 900 } as DOMRect,
      }),
    );
    expect(screen.getByRole("banner").getAttribute("data-pinned")).toBe(
      "false",
    );
  });
});
