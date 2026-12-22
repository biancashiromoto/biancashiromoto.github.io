import type { Language } from "../../i18n/language";
import { useLanguage } from "../../i18n/useLanguage";
import styles from "./LanguageSwitcher.module.scss";

// Cada opção aparece e é anunciada no próprio idioma (FR-011). O nome acessível é o
// próprio texto visível (WCAG 2.5.3).
const OPTIONS: ReadonlyArray<{
  lang: Language;
  label: string;
  docLang: string;
}> = [
  { lang: "pt", label: "Português", docLang: "pt-BR" },
  { lang: "en", label: "English", docLang: "en" },
];

export function LanguageSwitcher() {
  const { lang, messages, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={messages.languageGroupLabel}
      className={styles.langs}
    >
      {OPTIONS.map((option, index) => (
        <span key={option.lang} className={styles.option}>
          {index > 0 ? <span aria-hidden="true">|</span> : null}
          <button
            type="button"
            lang={option.docLang}
            aria-pressed={lang === option.lang}
            onClick={() => setLang(option.lang)}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
