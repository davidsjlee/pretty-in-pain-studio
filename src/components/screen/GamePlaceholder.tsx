import Image from "next/image";
import styles from "./GamePlaceholder.module.css";

export function GamePlaceholder() {
  return (
    <div className={styles.root}>
      <Image
        src="/arcade/game/placeholder.svg"
        alt="Game title screen"
        fill
        priority
        unoptimized
        className={styles.image}
      />
    </div>
  );
}
