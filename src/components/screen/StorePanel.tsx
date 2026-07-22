import type { StoreItem } from "@/lib/arcade/types";

type StorePanelProps = {
  title: string;
  description: string;
  items: StoreItem[];
};

export function StorePanel({ title, description, items }: StorePanelProps) {
  return (
    <div className="h-full overflow-y-auto p-6 font-mono text-arcade-screen-text">
      <h1 className="mb-2 text-2xl font-bold tracking-wider text-arcade-accent">
        {title}
      </h1>
      <p className="mb-6 text-sm text-arcade-screen-text-dim">{description}</p>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item.name}
            className="rounded border border-arcade-bezel bg-arcade-bg p-4"
          >
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <span className="font-bold text-arcade-accent">{item.name}</span>
              <span className="text-sm text-arcade-screen-text-dim">
                {item.price}
              </span>
            </div>
            <p className="text-sm text-arcade-screen-text-dim">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
