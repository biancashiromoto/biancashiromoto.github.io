import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import { fitToViewport } from "../Tooltip/fitToViewport";
import { Tooltip } from "../Tooltip/Tooltip";
import { useTooltip } from "../Tooltip/useTooltip";
import styles from "./CvMenu.module.scss";

// data-model.md Resume. O rótulo fica no idioma do arquivo.
export const RESUMES = [
  {
    label: "Português (BR)",
    lang: "pt-BR",
    href: "/cv/bianca-shiromoto-cv-pt.pdf",
  },
  { label: "English", lang: "en", href: "/cv/bianca-shiromoto-cv-en.pdf" },
] as const;

/**
 * Botão "CV" que abre a lista de currículos (padrão disclosure, research.md R8).
 * Fecha com Esc (foco volta ao botão), clique fora ou foco saindo do componente.
 */
export function CvMenu() {
  const { messages } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  // Clique em andamento dentro do menu: no Safari o link clicado não recebe foco, e o
  // blur sem destino não pode fechar o menu antes do clique chegar ao link.
  const pressingInside = useRef(false);
  const tooltip = useTooltip(!open);

  useLayoutEffect(() => {
    if (open && list.current) fitToViewport(list.current);
  }, [open]);

  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const onPointerDownInside = () => {
      pressingInside.current = true;
    };
    const onPointerUp = () => {
      pressingInside.current = false;
    };
    element.addEventListener("pointerdown", onPointerDownInside);
    document.addEventListener("pointerup", onPointerUp);
    return () => {
      element.removeEventListener("pointerdown", onPointerDownInside);
      document.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const element = wrapper.current;
    if (!open || !element) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!element.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next ? element.contains(next) : pressingInside.current) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("keydown", onKeyDown);
    element.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("keydown", onKeyDown);
      element.removeEventListener("focusout", onFocusOut);
    };
  }, [open]);

  return (
    <span ref={wrapper} className={styles.wrapper}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-label={messages.cvButtonLabel}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        {...tooltip.triggerProps}
      >
        CV
        <span className={styles.caret} aria-hidden="true">
          ▾
        </span>
        <Tooltip visible={tooltip.visible}>{messages.cvTooltip}</Tooltip>
      </button>
      {open ? (
        // role="list": o Safari tira a semântica de lista de um <ul> sem marcadores.
        // eslint-disable-next-line jsx-a11y/no-redundant-roles
        <ul ref={list} className={styles.menu} role="list">
          {RESUMES.map((resume) => (
            <li key={resume.lang}>
              <a
                href={resume.href}
                lang={resume.lang}
                hrefLang={resume.lang}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${resume.label} ${messages.newTabSuffix}`}
              >
                {resume.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </span>
  );
}
