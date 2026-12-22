import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { setMediaQuery } from "../../test/setup";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { NextSectionButton } from "./NextSectionButton";

function renderWithTarget(lang: "pt" | "en" = "pt") {
  return renderWithLanguage(
    <>
      <NextSectionButton targetId="alvo" />
      <section id="alvo" tabIndex={-1} aria-label="alvo" />
    </>,
    lang,
  );
}

describe("NextSectionButton", () => {
  it.each([
    ["pt", "Ir para Sobre mim"],
    ["en", "Go to About me"],
  ] as const)("em %s tem o nome do destino", async (lang, name) => {
    const { container } = renderWithTarget(lang);
    expect(screen.getByRole("button", { name })).toBeDefined();
    await expectNoAxeViolations(container);
  });

  it("rola suavemente até o destino e move o foco para ele", async () => {
    renderWithTarget();
    await userEvent.click(
      screen.getByRole("button", { name: "Ir para Sobre mim" }),
    );
    const target = screen.getByRole("region", { name: "alvo" });
    expect(target.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
    expect(document.activeElement).toBe(target);
  });

  it("com movimento reduzido, rola sem animação", async () => {
    setMediaQuery("(prefers-reduced-motion: reduce)", true);
    renderWithTarget();
    await userEvent.click(
      screen.getByRole("button", { name: "Ir para Sobre mim" }),
    );
    expect(
      screen.getByRole("region", { name: "alvo" }).scrollIntoView,
    ).toHaveBeenCalledWith({
      behavior: "auto",
      block: "start",
    });
  });

  it("não faz nada se o destino não existir", async () => {
    renderWithLanguage(<NextSectionButton targetId="inexistente" />);
    await userEvent.click(
      screen.getByRole("button", { name: "Ir para Sobre mim" }),
    );
    expect(document.activeElement).toBe(screen.getByRole("button"));
  });
});
