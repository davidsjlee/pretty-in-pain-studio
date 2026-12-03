"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  currentMoveDirection,
  setMoveDirection,
} from "@/lib/unity/input";
import {
  directionFromAngle,
  poseFromPointer,
  stickPivot,
  STICK_MAX_ANGLE,
} from "@/lib/unity/stick";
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

const RETURN_MS = 180;

export function ArcadeJoystick({
  label,
  tone,
  className = "",
}: ArcadeJoystickProps) {
  const id = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const angleRef = useRef(0);
  const [angle, setAngle] = useState(0);
  const ball = BALL[tone];
  const direction = directionFromAngle(angle);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    let activePointer: number | null = null;
    let frame = 0;

    const apply = (nextAngle: number, force: boolean) => {
      const next = Math.min(
        STICK_MAX_ANGLE,
        Math.max(-STICK_MAX_ANGLE, nextAngle),
      );
      const nextDirection = directionFromAngle(next);
      if (next !== angleRef.current) {
        angleRef.current = next;
        setAngle(next);
      }
      if (force || nextDirection !== currentMoveDirection()) {
        setMoveDirection(nextDirection);
      }
    };

    const cancelReturn = () => {
      if (frame === 0) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const pointerAngle = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return angleRef.current;
      const pivot = stickPivot(rect);
      return poseFromPointer(pivot.x, pivot.y, event.clientX, event.clientY)
        .angle;
    };

    const startReturn = () => {
      cancelReturn();
      const from = angleRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced || from === 0) {
        apply(0, true);
        return;
      }

      const start = performance.now();
      const step = (now: number) => {
        if (activePointer !== null) return;
        const t = Math.min(1, (now - start) / RETURN_MS);
        const eased = 1 - (1 - t) ** 3;
        if (t >= 1) {
          frame = 0;
          apply(0, true);
          return;
        }
        apply(from * (1 - eased), false);
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (activePointer !== null) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      cancelReturn();
      activePointer = event.pointerId;
      try {
        root.setPointerCapture(event.pointerId);
      } catch {
        // The pointer can already be gone. Release still returns the stick.
      }
      event.preventDefault();
      apply(pointerAngle(event), true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== activePointer) return;
      apply(pointerAngle(event), false);
    };

    const release = (event: PointerEvent) => {
      if (event.pointerId !== activePointer) return;
      if (
        event.type === "pointerleave" &&
        root.hasPointerCapture(event.pointerId)
      ) {
        return;
      }
      activePointer = null;
      startReturn();
    };

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", release);
    root.addEventListener("pointercancel", release);
    root.addEventListener("pointerleave", release);

    return () => {
      cancelReturn();
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", release);
      root.removeEventListener("pointercancel", release);
      root.removeEventListener("pointerleave", release);
      if (activePointer !== null || angleRef.current !== 0) {
        activePointer = null;
        angleRef.current = 0;
        setMoveDirection(0);
      }
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="slider"
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuemin={-1}
      aria-valuemax={1}
      aria-valuenow={direction}
      tabIndex={-1}
      className={`${styles.joystick} ${className}`}
    >
      <svg
        ref={svgRef}
        className={styles.graphic}
        viewBox="0 0 80 120"
        preserveAspectRatio="xMidYMid meet"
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
        <g transform={`rotate(${angle} 40 103)`}>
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
    </div>
  );
}
