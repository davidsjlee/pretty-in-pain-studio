import { ArcadeFooter } from "./ArcadeFooter";
import { ArcadeScreen } from "./ArcadeScreen";
import styles from "./ArcadeCabinet.module.css";

type ArcadeCabinetProps = {
  children: React.ReactNode;
};

export function ArcadeCabinet({ children }: ArcadeCabinetProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.frame}>
        <ArcadeScreen>{children}</ArcadeScreen>
        <ArcadeFooter />
      </div>
    </div>
  );
}
