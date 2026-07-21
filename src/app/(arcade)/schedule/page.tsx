import { schedule } from "@/src/content/schedule";
import { SchedulePanel } from "@/src/components/screen/StoreSchedulePanels";

export default function SchedulePage() {
  return (
    <SchedulePanel
      title={schedule.title}
      description={schedule.description}
      entries={schedule.entries}
    />
  );
}
