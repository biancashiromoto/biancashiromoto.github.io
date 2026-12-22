import { useLanguage } from "../../i18n/useLanguage";
import styles from "./NextSectionButton.module.scss";

interface NextSectionButtonProps {
  targetId: string;
}

export function NextSectionButton({ targetId }: NextSectionButtonProps) {
  const { messages } = useLanguage();

  function goToTarget() {
    const target = document.getElementById(targetId);
    if (!target) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    target.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      className={styles.next}
      aria-label={messages.nextToAbout}
      onClick={goToTarget}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        width="28"
        height="16"
        viewBox="0 0 28 16"
      >
        <path d="M2 2l12 12L26 2" fill="none" strokeWidth="2" />
      </svg>
    </button>
  );
}
