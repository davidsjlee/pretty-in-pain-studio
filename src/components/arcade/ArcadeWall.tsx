import type { CSSProperties } from "react";
import { arcadeStickers } from "@/lib/arcade/stickers";
import type { ArcadeWallSide } from "@/lib/arcade/types";
import styles from "./ArcadeWall.module.css";

type ArcadeWallProps = {
  side: ArcadeWallSide;
};

export function ArcadeWall({ side }: ArcadeWallProps) {
  const stickers = arcadeStickers.filter((sticker) => sticker.side === side);

  return (
    <div
      className={`${styles.wall} ${side === "left" ? styles.left : styles.right}`}
      data-wall={side}
    >
      <div className={styles.plane}>
        {stickers.map((sticker) => (
          // Stickers keep their own aspect ratio inside the wall plane.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={sticker.id}
            src={sticker.src}
            alt={sticker.alt}
            className={styles.sticker}
            draggable={false}
            style={
              {
                "--sticker-x": `${sticker.x * 100}%`,
                "--sticker-y": `${sticker.y * 100}%`,
                "--sticker-width": `${sticker.width * 100}%`,
                "--sticker-rotate": `${sticker.rotate ?? 0}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
