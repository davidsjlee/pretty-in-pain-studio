import Link from "next/link";

type ArcadeButtonProps = {
  label: string;
  href: string;
  asset: string;
  className?: string;
};

export function ArcadeButton({
  label,
  href,
  asset,
  className = "",
}: ArcadeButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`group block transition-transform hover:scale-105 active:scale-95 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset}
        alt=""
        className="h-full w-full object-contain drop-shadow-md group-hover:brightness-110"
      />
    </Link>
  );
}
