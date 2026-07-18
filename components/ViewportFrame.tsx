import type { ReactNode } from "react";
import styles from "./ViewportFrame.module.scss";

type ViewportFrameProps = {
  children: ReactNode;
  className?: string;
  label?: string;
};

/**
 * The site's signature structural motif: a bracketed "viewport" frame,
 * borrowed from 3D-editor and CAD viewport chrome — a nod to the
 * digital-twin / spatial-geometry work this portfolio is built around.
 * Reused around the hero scene, skill modules, project cards and the contact panel.
 */
export default function ViewportFrame({ children, className = "", label }: ViewportFrameProps) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
      {label && <span className={styles.label}>{label}</span>}
      {children}
    </div>
  );
}
