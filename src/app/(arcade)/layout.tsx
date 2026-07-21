import { ArcadeCabinet } from "@/src/components/arcade/ArcadeCabinet";

export default function ArcadeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ArcadeCabinet>{children}</ArcadeCabinet>;
}
