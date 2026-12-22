import { useRef } from "react";
import { BIO_ID, Bio } from "./components/Bio/Bio";
import { ContactLinks } from "./components/ContactLinks/ContactLinks";
import { CvMenu } from "./components/CvMenu/CvMenu";
import { Hero } from "./components/Hero/Hero";
import { LanguageSwitcher } from "./components/LanguageSwitcher/LanguageSwitcher";
import { usePinnedAfter } from "./components/LanguageSwitcher/usePinnedAfter";
import { NextSectionButton } from "./components/NextSectionButton/NextSectionButton";
import styles from "./App.module.scss";

const BAR_HEIGHT_PX = 60;

export function App() {
  const firstScreenArea = useRef<HTMLDivElement>(null);
  const pinned = usePinnedAfter(firstScreenArea, BAR_HEIGHT_PX);

  return (
    <>
      <header className={styles.bar} data-pinned={pinned}>
        <LanguageSwitcher />
      </header>
      <main className={styles.main}>
        <div className={styles.top}>
          <div className={styles.firstScreen}>
            <Hero>
              <ContactLinks />
              <CvMenu />
            </Hero>
            <NextSectionButton targetId={BIO_ID} />
            <div
              ref={firstScreenArea}
              className={styles.firstScreenArea}
              aria-hidden="true"
            />
          </div>
          <Bio />
        </div>
      </main>
    </>
  );
}
