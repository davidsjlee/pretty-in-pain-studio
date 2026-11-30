import styles from "./ArcadeScreen.module.css";

type ArcadeScreenProps = {
  children: React.ReactNode;
};

export function ArcadeScreen({ children }: ArcadeScreenProps) {
  return (
    <div className={styles.viewport}>
      <div className={styles.content}>{children}</div>
      <div className={styles.scanlines} />
    </div>
  );
}
