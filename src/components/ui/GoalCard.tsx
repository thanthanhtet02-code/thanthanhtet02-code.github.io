import type { LucideIcon } from "lucide-react";

type GoalCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  marker: string;
};

export function GoalCard({
  icon: Icon,
  title,
  description,
  marker,
}: GoalCardProps) {
  return (
    <article className="tech-panel motion-card group relative overflow-hidden border border-[#1c2b2c] bg-surface p-6 shadow-[9px_9px_0_#1c2b2c] sm:p-8">
      <div
        aria-hidden="true"
        className="absolute right-3 top-0 font-display text-8xl font-black leading-none text-[#1c2b2c]/[0.06]"
      >
        {marker}
      </div>
      <div className="relative flex items-start gap-5">
        <div className="grid size-12 shrink-0 place-items-center bg-primary text-white transition-transform duration-300 group-hover:translate-x-1">
          <Icon aria-hidden="true" className="size-5" />
        </div>
        <div className="max-w-xl">
          <p className="text-[10px] font-black uppercase text-accent">
            Movement {marker}
          </p>
          <h3 className="mt-2 font-display text-2xl font-black sm:text-3xl">
            {title}
          </h3>
          <p className="mt-3 leading-7 text-text-secondary">{description}</p>
        </div>
      </div>
    </article>
  );
}
