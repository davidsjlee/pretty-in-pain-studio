"use client";

import { usePathname } from "next/navigation";
import { arcadeButtons } from "@/lib/arcade/buttons";
import type { ArcadeButtonSlot } from "@/lib/arcade/types";
import { ArcadeButton } from "./ArcadeButton";
import { ArcadeJoystick } from "./ArcadeJoystick";
import styles from "./ArcadeFooter.module.css";

const slotClass: Record<ArcadeButtonSlot, string> = {
  north: styles.north,
  west: styles.west,
  east: styles.east,
  south: styles.south,
};

export function ArcadeFooter() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <footer className={styles.footer}>
      <div className={styles.shelf}>
        <div className={styles.buttons}>
          {arcadeButtons.map((button) => (
            <ArcadeButton
              key={button.id}
              label={button.label}
              href={button.href}
              color={button.color}
              shade={button.shade}
              className={slotClass[button.slot]}
              isActive={isActive(button.href)}
            />
          ))}
        </div>

        <ArcadeJoystick tone="purple" label="Joystick" />
      </div>
    </footer>
  );
}
