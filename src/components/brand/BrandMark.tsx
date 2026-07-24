import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  title?: string;
};

export function BrandMark({ className, title }: BrandMarkProps) {
  return (
    <svg
      aria-hidden={title ? undefined : "true"}
      className={cn("shrink-0", className)}
      fill="none"
      role={title ? "img" : undefined}
      viewBox="0 0 92 44"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M10 3H47L40 12H22L19 18H36L29 27H15L8 41H0L10 3Z"
        fill="currentColor"
      />
      <path
        d="M52 3H92L85 12H66L63 18H81L74 27H59L52 41H37L52 3Z"
        fill="currentColor"
      />
      <path d="M47 3H57L42 41H32L47 3Z" fill="#B27A42" />
    </svg>
  );
}

export function BrandLockup({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        inverse ? "text-white" : "text-[#1c2b2c]",
        className,
      )}
    >
      <BrandMark className="h-8 w-[67px]" />
      <span className="grid border-l border-current/25 pl-3 font-display text-[11px] font-black uppercase leading-[0.88]">
        <span>Form</span>
        <span>Focus</span>
      </span>
    </span>
  );
}
