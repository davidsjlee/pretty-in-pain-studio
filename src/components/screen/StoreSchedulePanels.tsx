import type { ScheduleEntry, StoreItem } from "@/src/lib/arcade/types";

type StorePanelProps = {
  title: string;
  description: string;
  items: StoreItem[];
};

export function StorePanel({ title, description, items }: StorePanelProps) {
  return (
    <div className="h-full overflow-y-auto p-6 font-mono text-[var(--arcade-screen-text)]">
      <h1 className="mb-2 text-2xl font-bold tracking-wider text-[var(--arcade-accent)]">
        {title}
      </h1>
      <p className="mb-6 text-sm text-[var(--arcade-screen-text-dim)]">
        {description}
      </p>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item.name}
            className="rounded border border-[var(--arcade-bezel)] bg-[#1a1a2e] p-4"
          >
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <span className="font-bold text-[var(--arcade-accent)]">
                {item.name}
              </span>
              <span className="text-sm text-[var(--arcade-screen-text-dim)]">
                {item.price}
              </span>
            </div>
            <p className="text-sm text-[var(--arcade-screen-text-dim)]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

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
    <div className="h-full overflow-y-auto p-6 font-mono text-[var(--arcade-screen-text)]">
      <h1 className="mb-2 text-2xl font-bold tracking-wider text-[var(--arcade-accent)]">
        {title}
      </h1>
      <p className="mb-6 text-sm text-[var(--arcade-screen-text-dim)]">
        {description}
      </p>
      <ul className="flex flex-col gap-3">
        {entries.map((entry) => (
          <li
            key={`${entry.date}-${entry.event}`}
            className="flex gap-4 border-b border-[var(--arcade-bezel)] pb-3 last:border-0"
          >
            <span className="w-16 shrink-0 text-sm font-bold text-[var(--arcade-accent-dim)]">
              {entry.date}
            </span>
            <div>
              <p className="text-sm font-bold">{entry.event}</p>
              <p className="text-xs text-[var(--arcade-screen-text-dim)]">
                {entry.location}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
