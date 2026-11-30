export type ArcadeWallSide = "left" | "right";

export type ArcadeSticker = {
  id: string;
  src: string;
  alt: string;
  side: ArcadeWallSide;
  /** 0–1 across the wall, measured from the outer edge. */
  x: number;
  /** 0–1 down the wall, measured from the top. */
  y: number;
  /** Width as a fraction of the wall width. Height follows the image. */
  width: number;
  /** In-plane rotation in degrees, applied before the wall perspective. */
  rotate?: number;
};

export type ArcadeButtonSlot = "north" | "west" | "east" | "south";

export type ArcadeButtonConfig = {
  id: string;
  label: string;
  href: string;
  asset: string;
  color: string;
  shade: string;
  slot: ArcadeButtonSlot;
};

export type ScreenSection = {
  heading: string;
  body: string;
};

export type ScreenContent = {
  title: string;
  sections: ScreenSection[];
};

export type StoreItem = {
  name: string;
  price: string;
  description: string;
};

export type ScheduleEntry = {
  date: string;
  event: string;
  location: string;
};
