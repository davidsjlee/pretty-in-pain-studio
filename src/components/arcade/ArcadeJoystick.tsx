"use client";

import { useId, useState } from "react";
import styles from "./ArcadeJoystick.module.css";

type ArcadeJoystickProps = {
  label: string;
  tone: "pink" | "purple";
  className?: string;
};

const BALL = {
  pink: { fill: "#f472b6", shade: "#db2777" },
  purple: { fill: "#c084fc", shade: "#7e22ce" },
} as const;

export function ArcadeJoystick({
  label,
  tone,
  className = "",
}: ArcadeJoystickProps) {
  const id = useId().replace(/:/g, "");
  const [wiggling, setWiggling] = useState(false);
  const ball = BALL[tone];

  const wiggle = () => {
    setWiggling(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setWiggling(true));
    });
  };

  return (
    <button
      type="button"
      className={`${styles.joystick} ${className}`}
      aria-label={label}
      onClick={wiggle}
    >
      <svg
        className={styles.graphic}
        viewBox="0 0 80 120"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-lift`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4f4f4" />
            <stop offset="100%" stopColor="#8a8a8a" />
          </linearGradient>
          <linearGradient id={`${id}-round`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" stopOpacity="0.4" />
            <stop offset="36%" stopColor="#fff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <ellipse cx="40" cy="110" rx="30" ry="10" fill="#6e6e6e" />
        <path
          d="M10 103 L10 110 A30 10 0 0 0 70 110 L70 103 Z"
          fill={`url(#${id}-lift)`}
        />
        <path
          d="M10 103 L10 110 A30 10 0 0 0 70 110 L70 103 Z"
          fill={`url(#${id}-round)`}
        />
        <path
          d="M10 104 L10 103 A30 10 0 0 1 70 103 L70 104 Z"
          fill="#f3f3f3"
        />
        <ellipse cx="31" cy="99.5" rx="10" ry="2.4" fill="#fff" opacity="0.55" />
        <path
          d="M10 103 L10 110 A30 10 0 0 0 70 110 L70 103 Z"
          fill={`url(#${id}-lift)`}
        />
        <path
          d="M10 103 L10 110 A30 10 0 0 0 70 110 L70 103 Z"
          fill={`url(#${id}-round)`}
        />
        <path
          d="M10 102 L10 103 A30 10 0 0 0 70 103 L70 102 Z"
          fill="#f3f3f3"
        />
        <g
          className={`${styles.stick} ${wiggling ? styles.wiggle : ""}`}
          onAnimationEnd={() => setWiggling(false)}
        >
          <rect x="36.5" y="61.5" width="7" height="41.5" rx="3.5" fill="#b0b0b0" />
          <circle cx="40" cy="44.5" r="25" fill={ball.shade} />
          <circle cx="40" cy="42.5" r="22.5" fill={ball.fill} />
          <ellipse
            cx="31.25"
            cy="32.5"
            rx="8.75"
            ry="5.625"
            fill="#ffffff"
            opacity="0.45"
          />
        </g>
      </svg>
    </button>
  );
}
