import { afterEach, describe, expect, it, vi } from "vitest";
import {
  STORAGE_KEY,
  detectBrowserLanguage,
  getInitialLanguage,
  readPreference,
  toDocumentLang,
  writePreference,
} from "./language";

function nav(languages: string[], language = languages[0] ?? "") {
  return { languages, language } as Pick<Navigator, "language" | "languages">;
}

describe("detectBrowserLanguage", () => {
  it.each([["pt-BR"], ["pt-PT"], ["PT"], ["pt"]])("%s → português", (code) => {
    expect(detectBrowserLanguage(nav([code]))).toBe("pt");
  });

  it.each([["fr-FR"], ["en-US"], ["es"]])("%s → inglês", (code) => {
    expect(detectBrowserLanguage(nav([code]))).toBe("en");
  });

  it("usa só a primeira língua preferida", () => {
    expect(detectBrowserLanguage(nav(["en-US", "pt-BR"]))).toBe("en");
    expect(detectBrowserLanguage(nav(["pt-BR", "en-US"]))).toBe("pt");
  });

  it("sem idioma informado → inglês", () => {
    expect(detectBrowserLanguage(nav([], ""))).toBe("en");
  });

  it("usa navigator.language quando a lista está vazia", () => {
    expect(detectBrowserLanguage(nav([], "pt-BR"))).toBe("pt");
  });
});

describe("preferência salva", () => {
  afterEach(() => vi.restoreAllMocks());

  it("grava e lê a escolha", () => {
    writePreference("pt");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("pt");
    expect(readPreference()).toBe("pt");
  });

  it("ignora valor inválido", () => {
    window.localStorage.setItem(STORAGE_KEY, "fr");
    expect(readPreference()).toBeNull();
  });

  it("não quebra quando o armazenamento lança erro", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    expect(() => writePreference("en")).not.toThrow();
    expect(readPreference()).toBeNull();
  });
});

describe("getInitialLanguage", () => {
  it("prefere a escolha salva ao idioma do navegador", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["en-US"]);
    window.localStorage.setItem(STORAGE_KEY, "pt");
    expect(getInitialLanguage()).toBe("pt");
  });

  it("sem escolha salva, segue o navegador", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["pt-BR"]);
    expect(getInitialLanguage()).toBe("pt");
  });
});

describe("toDocumentLang", () => {
  it("converte para o código do documento", () => {
    expect(toDocumentLang("pt")).toBe("pt-BR");
    expect(toDocumentLang("en")).toBe("en");
  });
});
