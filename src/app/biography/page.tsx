import { ScreenPanel } from "@/components/screen/ScreenPanel";
import { biography } from "@/content/biography";

export const metadata = {
  title: "Biography | Pretty in Pain Studio",
};

export default function BiographyPage() {
  return <ScreenPanel content={biography} />;
}
