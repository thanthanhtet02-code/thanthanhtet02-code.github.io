import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse";

const styles: Record<Variant, string> = {
  primary:
    "border border-primary bg-primary text-white shadow-[5px_5px_0_#1c2b2c] hover:border-[#1c2b2c] hover:bg-[#1c2b2c] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none",
  secondary:
    "border border-[#1c2b2c] bg-surface text-text-primary hover:bg-[#1c2b2c] hover:text-white",
  ghost:
    "text-text-primary hover:bg-[#1c2b2c] hover:text-white",
  inverse:
    "border border-white bg-white text-text-primary hover:border-primary hover:bg-primary hover:text-white",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-sm font-black uppercase transition duration-300 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

type LinkButtonProps = PropsWithChildren<
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    variant?: Variant;
    className?: string;
  }
>;

type NativeButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
    variant?: Variant;
    className?: string;
  }
>;

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: LinkButtonProps | NativeButtonProps) {
  const merged = cn(base, styles[variant], className);

  if (href) {
    return (
      <Link href={href} className={merged} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={merged} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
