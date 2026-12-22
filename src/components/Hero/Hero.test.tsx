import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { Hero } from "./Hero";

describe("Hero", () => {
  it.each([
    ["pt", "Foto de Bianca Shiromoto", "Desenvolvedora Front-end"],
    ["en", "Photo of Bianca Shiromoto", "Front-end Developer"],
  ] as const)("em %s mostra foto, nome e cargo", async (lang, alt, role) => {
    const { container } = renderWithLanguage(<Hero />, lang);
    expect(screen.getByRole("img", { name: alt })).toBeDefined();
    expect(
      screen.getByRole("heading", { level: 1, name: "Bianca Shiromoto" }),
    ).toBeDefined();
    expect(screen.getByText(role)).toBeDefined();
    await expectNoAxeViolations(container);
  });

  it("a imagem do notebook é ignorada pelo leitor de tela", () => {
    renderWithLanguage(<Hero />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.getByTestId("laptop").getAttribute("alt")).toBe("");
  });

  it("se o notebook não carregar, a imagem sai do layout", () => {
    renderWithLanguage(<Hero />);
    fireEvent.error(screen.getByTestId("laptop"));
    expect(screen.queryByTestId("laptop")).toBeNull();
  });

  it("mostra os links passados como filhos", () => {
    renderWithLanguage(
      <Hero>
        <a href="#x">contato</a>
      </Hero>,
    );
    expect(screen.getByRole("link", { name: "contato" })).toBeDefined();
  });
});
