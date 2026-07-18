"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import ViewportFrame from "./ViewportFrame";
import styles from "./Skills.module.scss";

export default function Skills() {
  const { locale } = useLocale();
  const t = content[locale].skills;

  return (
    <section id="skills" className={styles.section}>
      <Reveal>
        <span className={styles.eyebrow}>// {t.eyebrow}</span>
        <h2 className={styles.title}>{t.title}</h2>
      </Reveal>
      <Reveal className={styles.grid} stagger={0.08}>
        {t.groups.map((group) => (
          <ViewportFrame key={group.label} className={styles.module} label={group.label}>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ViewportFrame>
        ))}
      </Reveal>
    </section>
  );
}
