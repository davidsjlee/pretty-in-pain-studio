import type { ScheduleEntry } from "@/lib/arcade/types";

type SchedulePanelProps = {
  title: string;
  description: string;
  entries: ScheduleEntry[];
};

export function SchedulePanel({
  title,
  description,
  entries,
}: SchedulePanelProps) {
  return (
    <div className="h-full overflow-y-auto p-6 font-mono text-arcade-screen-text">
      <h1 className="mb-2 text-2xl font-bold tracking-wider text-arcade-accent">
        {title}
      </h1>
      <p className="mb-6 text-sm text-arcade-screen-text-dim">{description}</p>
      <ul className="flex flex-col gap-3">
        {entries.map((entry) => (
          <li
            key={`${entry.date}-${entry.event}`}
            className="flex gap-4 border-b border-arcade-bezel pb-3 last:border-0"
          >
            <span className="w-16 shrink-0 text-sm font-bold text-arcade-accent-dim">
              {entry.date}
            </span>
            <div>
              <p className="text-sm font-bold">{entry.event}</p>
              <p className="text-xs text-arcade-screen-text-dim">
                {entry.location}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
