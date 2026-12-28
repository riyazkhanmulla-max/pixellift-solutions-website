import Link from "next/link";
import type { MouseEvent } from "react";
import styles from "./logo.module.css";

type LogoProps = {
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export default function Logo({ href = "/#home", onClick }: LogoProps) {
  return (
    <Link href={href} className={styles.logo} aria-label="PixelLift Solutions — home" onClick={onClick}>
      <svg className={styles.mark} width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="13" height="13" rx="3.5" fill="currentColor" />
        <rect x="3" y="20" width="13" height="13" rx="3.5" fill="currentColor" />
        <rect x="20" y="20" width="13" height="13" rx="3.5" fill="currentColor" />
        <rect x="22" y="2" width="13" height="13" rx="3.5" fill="var(--cyan-400)" transform="rotate(7 28.5 8.5)" />
      </svg>
      <span className={styles.wordmark}>
        <span className={styles.name}>PixelLift</span>
        <span className={styles.sub}>SOLUTIONS</span>
      </span>
    </Link>
  );
}
