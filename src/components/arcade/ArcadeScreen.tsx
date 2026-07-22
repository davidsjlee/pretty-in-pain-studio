import styles from "./ArcadeScreen.module.css";

type ArcadeScreenProps = {
  children: React.ReactNode;
};

export function ArcadeScreen({ children }: ArcadeScreenProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bezel}>
        <div className={styles.viewport}>
          {children}
          <div className={styles.scanlines} />
        </div>
      </div>
    </div>
  );
}
