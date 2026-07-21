type ArcadeScreenProps = {
  children: React.ReactNode;
};

export function ArcadeScreen({ children }: ArcadeScreenProps) {
  return (
    <div className="relative w-full">
      {/* Screen bezel */}
      <div className="rounded-lg border-4 border-[var(--arcade-bezel)] bg-[var(--arcade-bezel)] p-3 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--arcade-screen-bg)]">
          {children}
          {/* Scanline overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
