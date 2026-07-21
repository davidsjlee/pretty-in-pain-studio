import { ArcadeFooter } from "./ArcadeFooter";
import { ArcadeScreen } from "./ArcadeScreen";

type ArcadeCabinetProps = {
  children: React.ReactNode;
};

export function ArcadeCabinet({ children }: ArcadeCabinetProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-[var(--arcade-bg)] p-4">
      <div className="flex w-full max-w-3xl flex-col">
        <ArcadeScreen>{children}</ArcadeScreen>
        <ArcadeFooter />
      </div>
    </div>
  );
}
