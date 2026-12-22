import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { getInitialLanguage, toDocumentLang } from "./i18n/language";
import { LanguageProvider } from "./i18n/LanguageProvider";
import "./styles/global.scss";

const initialLanguage = getInitialLanguage();
document.documentElement.lang = toDocumentLang(initialLanguage);

const root = document.getElementById("root");
if (!root) throw new Error("Elemento #root não encontrado.");

createRoot(root).render(
  <StrictMode>
    <LanguageProvider initialLanguage={initialLanguage}>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
