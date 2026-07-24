"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/brand/BrandMark";
import { Button } from "@/components/ui/Button";
import { navItems, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousActive = document.activeElement as HTMLElement | null;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
    );

    focusable[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      previousActive?.focus?.();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label="Open navigation"
        className="inline-flex size-11 items-center justify-center border border-[#1c2b2c] bg-[#1c2b2c] text-white transition hover:bg-primary"
        onClick={() => setOpen(true)}
        ref={triggerRef}
        type="button"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      {open ? (
        <div
          aria-hidden={!open}
          className="fixed inset-0 z-50 bg-[#142426]/65 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            aria-modal="true"
            className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-[#1c2b2c] bg-background p-5 shadow-lift"
            id="mobile-menu"
            onClick={(event) => event.stopPropagation()}
            ref={panelRef}
            role="dialog"
          >
            <div className="mb-8 flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)}>
                <BrandLockup />
              </Link>
              <button
                aria-label="Close navigation"
                className="inline-flex size-11 items-center justify-center border border-[#1c2b2c] bg-surface transition hover:bg-primary hover:text-white"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="grid gap-2">
              {navItems.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <Link
                    className={cn(
                      "border-b border-[#1c2b2c]/20 px-2 py-4 text-base font-black uppercase transition hover:border-primary hover:bg-primary hover:px-4 hover:text-white",
                      active ? "border-primary bg-primary px-4 text-white" : "text-text-primary",
                    )}
                    href={item.href}
                    key={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto grid gap-4">
              <Button
                className="w-full"
                href={siteConfig.bookingUrl}
                onClick={() => setOpen(false)}
              >
                Book a Consultation
              </Button>
              <p className="text-sm leading-6 text-text-secondary">
                {siteConfig.email}
                <br />
                {siteConfig.phone}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
