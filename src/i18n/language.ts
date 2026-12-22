// Idioma da página (data-model.md Language e LanguagePreference).
export type Language = "pt" | "en";

export const STORAGE_KEY = "lang";

export function isLanguage(value: unknown): value is Language {
  return value === "pt" || value === "en";
}

export function toDocumentLang(lang: Language): "pt-BR" | "en" {
  return lang === "pt" ? "pt-BR" : "en";
}

/** Só a primeira língua preferida do navegador conta. */
export function detectBrowserLanguage(
  nav: Pick<Navigator, "language" | "languages"> = navigator,
): Language {
  const first = nav.languages?.[0] ?? nav.language ?? "";
  return first.toLowerCase().startsWith("pt") ? "pt" : "en";
}

/** Lê a escolha salva; valor inválido ou armazenamento indisponível valem como ausência. */
export function readPreference(): Language | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(value) ? value : null;
  } catch {
    return null;
  }
}

/** Grava a escolha; se o armazenamento falhar, a escolha vale só na visita atual. */
export function writePreference(lang: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Sem armazenamento disponível: nada a fazer (FR-013).
  }
}

export function getInitialLanguage(): Language {
  return readPreference() ?? detectBrowserLanguage();
}
