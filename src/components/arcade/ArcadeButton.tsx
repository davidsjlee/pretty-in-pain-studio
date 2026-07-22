import Link from "next/link";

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
      className={`group block transition-transform hover:scale-105 active:scale-95 ${className} ${
        isActive ? "ring-2 ring-arcade-accent ring-offset-2 ring-offset-[#252525] rounded-full" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset}
        alt=""
        className={`h-full w-full object-contain drop-shadow-md group-hover:brightness-110 ${
          isActive ? "brightness-125" : ""
        }`}
      />
    </Link>
  );
}
