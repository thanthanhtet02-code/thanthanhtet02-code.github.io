import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border-l-4 border-primary bg-[#1c2b2c] px-3 py-2 text-xs font-black uppercase text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}
