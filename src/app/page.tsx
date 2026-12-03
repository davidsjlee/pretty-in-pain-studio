import { GamePlaceholder } from "@/components/screen/GamePlaceholder";
import { UnityGame } from "@/components/screen/UnityGame";
import { hasUnityBuild } from "@/lib/unity/build";

export default function HomePage() {
  if (!hasUnityBuild()) {
    return <GamePlaceholder />;
  }

  return <UnityGame />;
}
