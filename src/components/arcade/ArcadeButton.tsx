import { useId } from "react";
import Link from "next/link";
import styles from "./ArcadeButton.module.css";

type ArcadeButtonProps = {
  label: string;
  href: string;
  color: string;
  shade: string;
  className?: string;
  isActive?: boolean;
};

export function ArcadeButton({
  label,
  href,
  color,
  shade,
  className = "",
  isActive = false,
}: ArcadeButtonProps) {
  const id = useId().replace(/:/g, "");

  return (
    <Link
      href={href}
      draggable={false}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={`${styles.button} ${className}`}
    >
      <span className={styles.control}>
        <svg className={styles.graphic} viewBox="0 0 120 72" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={shade} />
            </linearGradient>
            <linearGradient id={`${id}-round`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000" stopOpacity="0.4" />
              <stop offset="36%" stopColor="#fff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
            </linearGradient>
            <clipPath id={`${id}-lip`}>
              <path d="M0 72 L0 48 L20 48 A40 9 0 0 0 100 48 L120 48 L120 72 Z" />
            </clipPath>
          </defs>

          <ellipse cx="60" cy="54" rx="46" ry="16" fill="#8a8a8a" />
          <ellipse cx="60" cy="50" rx="46" ry="16" fill="#e4e4e4" />

          <g className={styles.plunger}>
            <path
              d="M20 24 L20 48 A40 9 0 0 0 100 48 L100 24 Z"
              fill={`url(#${id}-wall)`}
            />
            <path
              d="M20 24 L20 48 A40 9 0 0 0 100 48 L100 24 Z"
              fill={`url(#${id}-round)`}
            />
            <ellipse cx="60" cy="24" rx="40" ry="14" fill={color} />
            <ellipse cx="48" cy="20" rx="13" ry="3.5" fill="#fff" opacity="0.28" />
          </g>

          <g clipPath={`url(#${id}-lip)`}>
            <ellipse cx="60" cy="54" rx="46" ry="16" fill="#8a8a8a" />
            <ellipse cx="60" cy="50" rx="46" ry="16" fill="#e4e4e4" />
          </g>
        </svg>
      </span>
    </Link>
  );
}
