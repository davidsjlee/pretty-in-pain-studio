import type { ArcadeSticker } from "./types";

/**
 * Side-wall stickers. Drop a jpeg, png, webp, gif, or svg in
 * public/arcade/stickers/ and append an entry here. The wall transform
 * projects the image; no component change is required.
 *
 * x is the distance from the outer edge, y is the distance from the top,
 * and width is the fraction of the wall. rotate is degrees in the wall plane.
 */
export const arcadeStickers: ArcadeSticker[] = [];
