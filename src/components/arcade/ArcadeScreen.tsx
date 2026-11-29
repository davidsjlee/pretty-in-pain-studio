import styles from "./ArcadeScreen.module.css";

type ArcadeScreenProps = {
  children: React.ReactNode;
};

export function ArcadeScreen({ children }: ArcadeScreenProps) {
  return (
    <div className={styles.viewport}>
      {children}
      <div className={styles.scanlines} />
    </div>
  );
}
