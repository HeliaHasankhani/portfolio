"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import ViewportFrame from "./ViewportFrame";
import styles from "./Contact.module.scss";

export default function Contact() {
  const { locale } = useLocale();
  const t = content[locale].contact;

  return (
    <section id="contact" className={styles.section}>
      <Reveal>
        <ViewportFrame className={styles.panel}>
          <span className={styles.eyebrow}>// {t.eyebrow}</span>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.body}>{t.body}</p>
          <div className={styles.links}>
            <a href={`mailto:${t.email}`}>{t.email}</a>
            <a href="https://github.com/HeliaHasankhani" target="_blank" rel="noreferrer">
              {t.github}
            </a>
            <a href="https://ir.linkedin.com/in/helia-hasankhani-71570a45" target="_blank" rel="noreferrer">
              {t.linkedin}
            </a>
          </div>
          <div className={styles.resumes}>
            <a href="/resume-en.pdf" download className={styles.resumeBtn}>
              {t.resumeEn}
            </a>
            <a href="/resume-fa.pdf" download className={styles.resumeBtn}>
              {t.resumeFa}
            </a>
          </div>
        </ViewportFrame>
      </Reveal>
    </section>
  );
}
