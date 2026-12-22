import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { App } from "../../App";
import { STORAGE_KEY } from "../../i18n/language";
import { expectNoAxeViolations } from "../../test/axe";
import { renderWithLanguage } from "../../test/render";
import { LanguageSwitcher } from "./LanguageSwitcher";

describe("LanguageSwitcher", () => {
  it("é um grupo nomeado com as opções no próprio idioma", async () => {
    const { container } = renderWithLanguage(<LanguageSwitcher />, "pt");
    expect(screen.getByRole("group", { name: "Idioma" })).toBeDefined();
    const pt = screen.getByRole("button", { name: "Português" });
    const en = screen.getByRole("button", { name: "English" });
    expect(pt.getAttribute("lang")).toBe("pt-BR");
    expect(en.getAttribute("lang")).toBe("en");
    expect(pt.getAttribute("aria-pressed")).toBe("true");
    expect(en.getAttribute("aria-pressed")).toBe("false");
    await expectNoAxeViolations(container);
  });

  it("troca todos os textos, o lang e o título, e grava a escolha", async () => {
    renderWithLanguage(<App />, "pt");
    await userEvent.click(screen.getByRole("button", { name: "English" }));

    expect(screen.getByText("Front-end Developer")).toBeDefined();
    expect(screen.getByRole("region", { name: "About me" })).toBeDefined();
    expect(
      screen.getByRole("img", { name: "Photo of Bianca Shiromoto" }),
    ).toBeDefined();
    expect(screen.getByRole("group", { name: "Language" })).toBeDefined();
    expect(
      screen
        .getByRole("button", { name: "English" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("Bianca Shiromoto · Front-end Developer");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("en");
  });

  it("funciona mesmo se o armazenamento estiver bloqueado", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    renderWithLanguage(<App />, "en");
    await userEvent.click(screen.getByRole("button", { name: "Português" }));
    expect(screen.getByText("Desenvolvedora Front-end")).toBeDefined();
  });
});
