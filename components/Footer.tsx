"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import styles from "./Footer.module.scss";

export default function Footer() {
  const { locale } = useLocale();
  const t = content[locale].footer;

  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} Helia Hasankhani</span>
      <span>{t.built}</span>
    </footer>
  );
}
