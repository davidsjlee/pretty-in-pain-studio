"use client";

import { usePathname } from "next/navigation";
import { arcadeButtons } from "@/lib/arcade/buttons";
import { ArcadeButton } from "./ArcadeButton";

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
    <footer className="mt-4 rounded-xl border border-arcade-bezel bg-[#252525] px-6 py-5 shadow-lg">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex justify-start">
          {dpad && (
            <ArcadeButton
              label={dpad.label}
              href={dpad.href}
              asset={dpad.asset}
              className="h-16 w-16 opacity-60"
              isActive={isActive(dpad.href)}
            />
          )}
        </div>

        <div className="flex justify-center">
          {start && (
            <ArcadeButton
              label={start.label}
              href={start.href}
              asset={start.asset}
              className="h-10 w-20"
              isActive={isActive(start.href)}
            />
          )}
        </div>

        <div className="flex justify-end gap-2">
          {actionButtons.map((button) => (
            <ArcadeButton
              key={button.id}
              label={button.label}
              href={button.href}
              asset={button.asset}
              className="h-12 w-12"
              isActive={isActive(button.href)}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
