import Image from "next/image";

export function GamePlaceholder() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="/arcade/game/placeholder.svg"
        alt="Game title screen"
        fill
        priority
        unoptimized
        className="object-cover"
      />
    </div>
  );
}
