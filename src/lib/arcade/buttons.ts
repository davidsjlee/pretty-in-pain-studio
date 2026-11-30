import type { ArcadeButtonConfig } from "./types";

export const arcadeButtons = [
  {
    id: "home",
    label: "Home",
    href: "/",
    asset: "/arcade/buttons/start.svg",
    color: "#FFCB77",
    shade: "#c99a45",
    slot: "north",
  },
  {
    id: "bio",
    label: "Biography",
    href: "/biography",
    asset: "/arcade/buttons/a.svg",
    color: "#7BDFF2",
    shade: "#4fa8bc",
    slot: "west",
  },
  {
    id: "store",
    label: "Store",
    href: "/store",
    asset: "/arcade/buttons/b.svg",
    color: "#D72657",
    shade: "#a01d44",
    slot: "east",
  },
  {
    id: "schedule",
    label: "Schedule",
    href: "/schedule",
    asset: "/arcade/buttons/x.svg",
    color: "#69D84F",
    shade: "#4a9a38",
    slot: "south",
  },
] satisfies ArcadeButtonConfig[];
