import type { ArcadeButtonConfig } from "./types";

export const arcadeButtons = [
  {
    id: "home",
    label: "Home",
    href: "/",
    asset: "/arcade/buttons/start.svg",
    color: "#5a5a5a",
    shade: "#2e2e2e",
  },
  {
    id: "bio",
    label: "Biography",
    href: "/biography",
    asset: "/arcade/buttons/a.svg",
    color: "#c0392b",
    shade: "#7b241c",
  },
  {
    id: "store",
    label: "Store",
    href: "/store",
    asset: "/arcade/buttons/b.svg",
    color: "#2980b9",
    shade: "#1a5276",
  },
  {
    id: "schedule",
    label: "Schedule",
    href: "/schedule",
    asset: "/arcade/buttons/x.svg",
    color: "#27ae60",
    shade: "#196f3d",
  },
] satisfies ArcadeButtonConfig[];
