"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import HeroScene from "./HeroScene";
import ViewportFrame from "./ViewportFrame";
import styles from "./Hero.module.scss";

export default function Hero() {
  const { locale } = useLocale();
  const t = content[locale].hero;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const targets = el.querySelectorAll("[data-hero-anim]");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(targets, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 });
    return () => {
      tl.kill();
    };
  }, [locale]);

  return (
    <section id="top" className={styles.hero} ref={rootRef}>
      <div className={styles.copy}>
        <span className={styles.eyebrow} data-hero-anim>
          // {t.eyebrow}
        </span>
        <h1 className={styles.name} data-hero-anim>
          {t.name}
        </h1>
        <p className={styles.tagline} data-hero-anim>
          {t.tagline}
        </p>
        <div className={styles.ctas} data-hero-anim>
          <a href="#work" className={styles.primary}>
            {t.ctaPrimary}
          </a>
          <a href="#contact" className={styles.secondary}>
            {t.ctaSecondary}
          </a>
        </div>
      </div>
      <ViewportFrame className={styles.viewport} label={t.viewportLabel}>
        <HeroScene />
      </ViewportFrame>
    </section>
  );
}
