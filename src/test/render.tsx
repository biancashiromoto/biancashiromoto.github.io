import { render, type RenderResult } from "@testing-library/react";
import type { ReactElement } from "react";
import type { Language } from "../i18n/language";
import { LanguageProvider } from "../i18n/LanguageProvider";

/** Renderiza dentro do LanguageProvider no idioma pedido. */
export function renderWithLanguage(
  ui: ReactElement,
  lang: Language = "pt",
): RenderResult {
  return render(
    <LanguageProvider initialLanguage={lang}>{ui}</LanguageProvider>,
  );
}
