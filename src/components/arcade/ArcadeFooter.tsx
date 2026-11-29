"use client";

import { usePathname } from "next/navigation";
import { arcadeButtons } from "@/lib/arcade/buttons";
import { ArcadeButton } from "./ArcadeButton";
import { ArcadeJoystick } from "./ArcadeJoystick";
import styles from "./ArcadeFooter.module.css";

export function ArcadeFooter() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <footer className={styles.footer}>
      <div className={styles.shelf}>
        <ArcadeJoystick tone="pink" label="Left joystick" />

        <div className={styles.buttons}>
          {arcadeButtons.map((button) => (
            <ArcadeButton
              key={button.id}
              label={button.label}
              href={button.href}
              color={button.color}
              shade={button.shade}
              isActive={isActive(button.href)}
            />
          ))}
        </div>

        <ArcadeJoystick tone="purple" label="Right joystick" />
      </div>
    </footer>
  );
}
