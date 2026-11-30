import { ArcadeFooter } from "./ArcadeFooter";
import { ArcadeMarquee } from "./ArcadeMarquee";
import { ArcadeScreen } from "./ArcadeScreen";
import styles from "./ArcadeCabinet.module.css";

type ArcadeCabinetProps = {
  children: React.ReactNode;
};

export function ArcadeCabinet({ children }: ArcadeCabinetProps) {
  return (
    <div className={styles.shell}>
      <ArcadeMarquee />
      <div className={styles.frame}>
        <ArcadeScreen>{children}</ArcadeScreen>
        <ArcadeFooter />
      </div>
    </div>
  );
}
