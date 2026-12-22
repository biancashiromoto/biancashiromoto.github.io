import { useState, type ReactNode } from "react";
import photo from "../../assets/foto-perfil.jpg";
import laptop from "../../assets/notebook.jpg";
import { useLanguage } from "../../i18n/useLanguage";
import styles from "./Hero.module.scss";

export const NAME = "Bianca Shiromoto";

interface HeroProps {
  /** Links de contato e menu do CV. */
  children?: ReactNode;
}

export function Hero({ children }: HeroProps) {
  const { messages } = useLanguage();
  const [laptopFailed, setLaptopFailed] = useState(false);

  return (
    <>
      <div className={styles.intro}>
        <img
          className={styles.photo}
          src={photo}
          alt={messages.photoAlt}
          width={140}
          height={140}
        />
        <h1 className={styles.name}>
          <span className={styles.typing}>
            <span>{NAME}</span>
          </span>
        </h1>
        <p className={styles.role}>{messages.role}</p>
        {children ? <div className={styles.links}>{children}</div> : null}
      </div>
      {laptopFailed ? null : (
        <img
          className={styles.laptop}
          src={laptop}
          alt=""
          aria-hidden="true"
          data-testid="laptop"
          onError={() => setLaptopFailed(true)}
        />
      )}
    </>
  );
}
