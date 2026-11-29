"use client";

import { useState } from "react";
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
        <ellipse cx="40" cy="114" rx="24" ry="6" fill="#111111" />
        <ellipse cx="40" cy="112" rx="18" ry="4.5" fill="#2a2a2a" />
        <g
          className={`${styles.stick} ${wiggling ? styles.wiggle : ""}`}
          onAnimationEnd={() => setWiggling(false)}
        >
          <rect x="36.5" y="46" width="7" height="68" rx="3.5" fill="#1a1a1a" />
          <circle cx="40" cy="34" r="20" fill={ball.shade} />
          <circle cx="40" cy="32" r="18" fill={ball.fill} />
          <ellipse
            cx="33"
            cy="24"
            rx="7"
            ry="4.5"
            fill="#ffffff"
            opacity="0.45"
          />
        </g>
      </svg>
    </button>
  );
}
