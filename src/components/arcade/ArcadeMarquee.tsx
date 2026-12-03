import { marqueeTitle } from "@/lib/arcade/site";
import styles from "./ArcadeMarquee.module.css";

export function ArcadeMarquee() {
  return (
    <header className={styles.marquee}>
      <p className={styles.title}>{marqueeTitle}</p>
    </header>
  );
}
