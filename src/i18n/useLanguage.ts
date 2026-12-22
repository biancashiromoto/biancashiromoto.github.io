import { useContext } from "react";
import { LanguageContext, type LanguageContextValue } from "./LanguageProvider";

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage precisa estar dentro de <LanguageProvider>.");
  }
  return value;
}
