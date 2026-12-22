import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { STORAGE_KEY } from "./language";
import { LanguageProvider } from "./LanguageProvider";
import { useLanguage } from "./useLanguage";

function Probe() {
  const { lang, messages, setLang } = useLanguage();
  return (
    <div>
      <p>{messages.role}</p>
      <button
        type="button"
        onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      >
        trocar
      </button>
    </div>
  );
}

describe("LanguageProvider", () => {
  it("aplica o idioma inicial ao documento", () => {
    render(
      <LanguageProvider initialLanguage="en">
        <Probe />
      </LanguageProvider>,
    );
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("Bianca Shiromoto · Front-end Developer");
    expect(screen.getByText("Front-end Developer")).toBeDefined();
  });

  it("troca textos, lang e título, e grava a escolha", async () => {
    render(
      <LanguageProvider initialLanguage="en">
        <Probe />
      </LanguageProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "trocar" }));
    expect(screen.getByText("Desenvolvedora Front-end")).toBeDefined();
    expect(document.documentElement.lang).toBe("pt-BR");
    expect(document.title).toBe("Bianca Shiromoto · Desenvolvedora Front-end");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("pt");
  });

  it("useLanguage fora do provider lança erro claro", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Probe />)).toThrow(/LanguageProvider/);
  });
});
