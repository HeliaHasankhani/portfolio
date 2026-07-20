"use client";

import { useRef, type MouseEvent } from "react";
import { gsap } from "gsap";
import { useLocale } from "@/lib/LocaleProvider";
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import ViewportFrame from "./ViewportFrame";
import styles from "./Projects.module.scss";

type ProjectLink = { label: string; href: string };

type ProjectItem = {
  tag: string;
  title: string;
  period: string;
  description: string;
  stack: readonly string[];
  link?: ProjectLink;
};

function ProjectCard({ item, flagship }: { item: ProjectItem; flagship?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5;

    if (!quickX.current) {
      quickX.current = gsap.quickTo(card, "rotateY", { duration: 0.4, ease: "power3.out" });
      quickY.current = gsap.quickTo(card, "rotateX", { duration: 0.4, ease: "power3.out" });
    }
    quickX.current(relX * 6);
    quickY.current?.(relY * -6);
  }

  function handleLeave() {
    quickX.current?.(0);
    quickY.current?.(0);
  }

  return (
    <ViewportFrame className={`${styles.card} ${flagship ? styles.flagship : ""}`} label={item.tag}>
      <div ref={cardRef} className={styles.tilt} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className={styles.cardHead}>
          <h3>{item.title}</h3>
          <span className={styles.period}>{item.period}</span>
        </div>
        <p>{item.description}</p>
        <ul className={styles.stack}>
          {item.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {item.link && (
          <a href={item.link.href} target="_blank" rel="noreferrer" className={styles.link}>
            {item.link.label} ↗
          </a>
        )}
      </div>
    </ViewportFrame>
  );
}

export default function Projects() {
  const { locale } = useLocale();
  const t = content[locale].projects;

  return (
    <section id="work" className={styles.section}>
      <Reveal>
        <span className={styles.eyebrow}>// {t.eyebrow}</span>
        <h2 className={styles.title}>{t.title}</h2>
      </Reveal>
      <Reveal className={styles.grid} stagger={0.08}>
        {t.items.map((item, index) => (
          <ProjectCard key={item.title} item={item} flagship={index === 0} />
        ))}
      </Reveal>
    </section>
  );
}
