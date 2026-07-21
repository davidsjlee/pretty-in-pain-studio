import type { ScheduleEntry } from "@/src/lib/arcade/types";

export const schedule = {
  title: "Schedule",
  description: "Upcoming shows, releases, and events.",
  entries: [
    {
      date: "TBD",
      event: "Site Launch",
      location: "Online",
    },
    {
      date: "TBD",
      event: "Next Event",
      location: "Coming soon",
    },
  ] satisfies ScheduleEntry[],
};
