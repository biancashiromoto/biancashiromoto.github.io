import { useLanguage } from "../../i18n/useLanguage";
import styles from "./Bio.module.scss";

export const BIO_ID = "sobre";

export function Bio() {
  const { messages } = useLanguage();
  return (
    <section
      id={BIO_ID}
      className={styles.bio}
      aria-label={messages.aboutLabel}
      tabIndex={-1}
    >
      {messages.bio.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}
