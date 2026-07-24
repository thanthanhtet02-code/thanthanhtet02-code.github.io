import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLockup, BrandMark } from "@/components/brand/BrandMark";
import { legalNavItems, navItems, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-[#172a2f] text-white">
      <div className="mx-auto max-w-content px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <Link
          className="group flex items-end justify-between gap-6 border-b border-white/25 pb-10"
          href="/book"
        >
          <span className="max-w-5xl font-display text-[clamp(3rem,8vw,8rem)] font-black leading-[0.82] text-balance">
            Let’s move.
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-12 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2 sm:size-20"
          />
        </Link>

        <div className="grid gap-12 py-12 lg:grid-cols-[1.2fr_0.7fr_0.9fr] lg:py-16">
          <div className="max-w-md">
            <Link href="/">
              <BrandLockup inverse />
            </Link>
            <p className="mt-4 leading-7 text-white/65">{siteConfig.description}</p>
            <p className="mt-6 text-sm text-white/45">
              Copyright {year} {siteConfig.shortName}. All rights reserved.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase text-primary">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-5 grid gap-3">
              {[...navItems, { label: "Book a Consultation", href: "/book" }].map(
                (item) => (
                  <Link
                    className="group inline-flex items-center justify-between gap-3 border-b border-white/15 pb-3 text-sm font-bold text-white/70 transition hover:text-white"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                ),
              )}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase text-primary">Contact</h2>
            <div className="mt-5 grid gap-4 text-sm text-white/70">
              <a
                className="inline-flex items-center gap-3 transition hover:text-white"
                href={`mailto:${siteConfig.email}`}
              >
                <Mail aria-hidden="true" className="size-4" />
                {siteConfig.email}
              </a>
              <a
                className="inline-flex items-center gap-3 transition hover:text-white"
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              >
                <Phone aria-hidden="true" className="size-4" />
                {siteConfig.phone}
              </a>
              <a
                className="inline-flex items-center gap-3 transition hover:text-white"
                href={siteConfig.instagram}
                rel="noreferrer"
                target="_blank"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
                Instagram
              </a>
              <span className="inline-flex items-center gap-3">
                <MapPin aria-hidden="true" className="size-4" />
                {siteConfig.serviceArea}
              </span>
            </div>
            <nav aria-label="Legal navigation" className="mt-7 flex flex-wrap gap-4">
              {legalNavItems.map((item) => (
                <Link
                  className="text-xs text-white/45 transition hover:text-white"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
        <BrandMark className="mx-auto h-auto w-full max-w-[1180px] text-white opacity-[0.055]" />
      </div>
    </footer>
  );
}
