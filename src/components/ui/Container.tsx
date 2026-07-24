import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = PropsWithChildren<{
  className?: string;
  as?: "div" | "section" | "article";
}>;

export function Container({
  as: Component = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </Component>
  );
}
