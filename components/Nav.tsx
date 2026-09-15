"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import styles from "./Nav.module.scss";

export default function Nav() {
  const { locale, toggle } = useLocale();
  const t = content[locale].nav;

  return (
    <header className={styles.nav}>
      <a href="#top" className={styles.mark}>
        HH
      </a>
      <nav className={styles.links}>
        <a href="#work">{t.work}</a>
        <a href="#skills">{t.skills}</a>
        <a href="#experience">{t.experience}</a>
        {/* <a href="#contact">{t.contact}</a> */}
      </nav>
      <button className={styles.toggle} onClick={toggle} aria-label="Toggle language">
        {locale === "en" ? "FA" : "EN"}
      </button>
    </header>
  );
}
