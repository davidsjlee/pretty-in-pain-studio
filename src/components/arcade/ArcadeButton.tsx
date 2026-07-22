import Link from "next/link";
import styles from "./ArcadeButton.module.css";

type ArcadeButtonProps = {
  label: string;
  href: string;
  asset: string;
  className?: string;
  isActive?: boolean;
};

export function ArcadeButton({
  label,
  href,
  asset,
  className = "",
  isActive = false,
}: ArcadeButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={`${styles.button} ${isActive ? styles.buttonActive : ""} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset}
        alt=""
        className={`${styles.image} ${isActive ? styles.imageActive : ""}`}
      />
    </Link>
  );
}
