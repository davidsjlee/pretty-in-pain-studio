import { SchedulePanel } from "@/components/screen/SchedulePanel";
import { schedule } from "@/content/schedule";

export const metadata = {
  title: "Schedule | Pretty in Pain Studio",
};

export default function SchedulePage() {
  return (
    <SchedulePanel
      title={schedule.title}
      description={schedule.description}
      entries={schedule.entries}
    />
  );
}
