"use client";

import { usePathname } from "next/navigation";
import { arcadeButtons } from "@/lib/arcade/buttons";
import { ArcadeButton } from "./ArcadeButton";
import styles from "./ArcadeFooter.module.css";

export function ArcadeFooter() {
  const pathname = usePathname();

  const dpad = arcadeButtons.find((b) => b.id === "dpad-up");
  const start = arcadeButtons.find((b) => b.id === "home");
  const actionButtons = arcadeButtons.filter((b) =>
    ["bio", "store", "schedule"].includes(b.id),
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.left}>
          {dpad && (
            <ArcadeButton
              label={dpad.label}
              href={dpad.href}
              asset={dpad.asset}
              className={styles.dpad}
              isActive={isActive(dpad.href)}
            />
          )}
        </div>

        <div className={styles.center}>
          {start && (
            <ArcadeButton
              label={start.label}
              href={start.href}
              asset={start.asset}
              className={styles.start}
              isActive={isActive(start.href)}
            />
          )}
        </div>

        <div className={styles.right}>
          {actionButtons.map((button) => (
            <ArcadeButton
              key={button.id}
              label={button.label}
              href={button.href}
              asset={button.asset}
              className={styles.action}
              isActive={isActive(button.href)}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
