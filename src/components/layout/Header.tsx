"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/brand/BrandMark";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { navItems, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-[#f6f4ef]/95 backdrop-blur-xl transition duration-300",
        scrolled
          ? "border-[#1c2b2c]/15 shadow-[0_12px_30px_rgba(28,43,44,0.07)]"
          : "border-[#1c2b2c]/10",
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-content items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <Link
          aria-label={`${siteConfig.name} home`}
          className="group"
          href="/"
        >
          <BrandLockup className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-1 py-3 text-sm font-bold transition after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:bg-accent after:transition-transform",
                  active
                    ? "text-text-primary after:scale-x-100"
                    : "text-text-secondary after:scale-x-0 hover:text-text-primary hover:after:scale-x-100",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button className="hidden lg:inline-flex" href={siteConfig.bookingUrl}>
            <CalendarCheck aria-hidden="true" className="size-4" />
            Book a Consultation
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
