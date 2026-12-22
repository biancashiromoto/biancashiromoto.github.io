import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toDocumentLang, writePreference, type Language } from "./language";
import { messages, type Messages } from "./messages";

export interface LanguageContextValue {
  lang: Language;
  messages: Messages;
  setLang: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  initialLanguage: Language;
  children: ReactNode;
}

export function LanguageProvider({
  initialLanguage,
  children,
}: LanguageProviderProps) {
  const [lang, setLangState] = useState<Language>(initialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    writePreference(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = toDocumentLang(lang);
    document.title = messages[lang].documentTitle;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, messages: messages[lang], setLang }),
    [lang, setLang],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
