import type { ScreenContent } from "@/src/lib/arcade/types";

type ScreenPanelProps = {
  content: ScreenContent;
};

export function ScreenPanel({ content }: ScreenPanelProps) {
  return (
    <div className="h-full overflow-y-auto p-6 font-mono text-[var(--arcade-screen-text)]">
      <h1 className="mb-6 text-2xl font-bold tracking-wider text-[var(--arcade-accent)]">
        {content.title}
      </h1>
      <div className="flex flex-col gap-6">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-[var(--arcade-accent-dim)]">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--arcade-screen-text-dim)]">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
