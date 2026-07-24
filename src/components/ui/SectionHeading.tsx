import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-5 lg:mb-14",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      {eyebrow ? (
        <p className="border-l-4 border-primary pl-3 text-xs font-black uppercase text-accent">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-[clamp(2.2rem,4.2vw,4.8rem)] font-black leading-[0.94] text-balance">
          {title}
        </h2>
        {intro ? (
          <p className="max-w-2xl text-base leading-8 text-text-secondary sm:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
