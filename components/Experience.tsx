"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import styles from "./Experience.module.scss";

export default function Experience() {
  const { locale } = useLocale();
  const t = content[locale].experience;

  return (
    <section id="experience" className={styles.section}>
      <Reveal>
        <span className={styles.eyebrow}>// {t.eyebrow}</span>
        <h2 className={styles.title}>{t.title}</h2>
      </Reveal>
      <div className={styles.timeline}>
        {t.items.map((role) => (
          <Reveal key={role.role + role.period} className={styles.row}>
            <div className={styles.period}>{role.period}</div>
            <div className={styles.body}>
              <h3>
                {role.role} <span>· {role.org}</span>
              </h3>
              {role.note && <p className={styles.note}>{role.note}</p>}
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
