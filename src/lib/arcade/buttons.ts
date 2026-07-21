import type { ArcadeButtonConfig } from "./types";

export const arcadeButtons = [
  {
    id: "home",
    label: "Home",
    href: "/",
    asset: "/arcade/buttons/start.svg",
    gridArea: "start",
  },
  {
    id: "bio",
    label: "Biography",
    href: "/biography",
    asset: "/arcade/buttons/a.svg",
    gridArea: "a",
  },
  {
    id: "store",
    label: "Store",
    href: "/store",
    asset: "/arcade/buttons/b.svg",
    gridArea: "b",
  },
  {
    id: "schedule",
    label: "Schedule",
    href: "/schedule",
    asset: "/arcade/buttons/x.svg",
    gridArea: "x",
  },
  {
    id: "dpad-up",
    label: "Up",
    href: "/",
    asset: "/arcade/buttons/dpad.svg",
    gridArea: "dpad",
  },
] satisfies ArcadeButtonConfig[];
