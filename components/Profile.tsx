"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import ViewportFrame from "./ViewportFrame";
import styles from "./Profile.module.scss";

export default function Profile() {
  const { locale } = useLocale();
  const t = content[locale].profile;

  return (
    <section className={styles.section}>
      <Reveal>
        <span className={styles.eyebrow}>// {t.eyebrow}</span>
        <h2 className={styles.title}>{t.title}</h2>
      </Reveal>
      <div className={styles.grid}>
        <Reveal className={styles.bodyCol} delay={0.05}>
          <p>{t.body}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ViewportFrame className={styles.facts}>
            <dl>
              {t.facts.map((fact) => (
                <div key={fact.k} className={styles.fact}>
                  <dt>{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              ))}
            </dl>
          </ViewportFrame>
        </Reveal>
      </div>
    </section>
  );
}
