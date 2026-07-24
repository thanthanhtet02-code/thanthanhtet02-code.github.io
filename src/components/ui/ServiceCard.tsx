import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Service } from "@/types";

type ServiceCardProps = {
  service: Service;
  highlight?: boolean;
  index?: number;
};

export function ServiceCard({
  service,
  highlight = false,
  index = 1,
}: ServiceCardProps) {
  return (
    <article
      className={
        highlight
          ? "service-card motion-card group relative min-h-[700px] overflow-hidden border border-primary bg-[#1c2b2c] text-white shadow-[8px_8px_0_#3d7468]"
          : "service-card motion-card group relative min-h-[700px] overflow-hidden border border-[#1c2b2c] bg-surface text-text-primary shadow-[8px_8px_0_#1c2b2c]"
      }
    >
      <div className="relative h-72 overflow-hidden border-b border-current sm:h-80">
        <Image
          alt={service.imageAlt}
          className="object-cover transition duration-700 group-hover:scale-[1.025]"
          fill
          loading={index <= 2 ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 38vw, 82vw"
          src={service.image}
          style={{ objectPosition: service.imagePosition }}
          unoptimized
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c2b2c]/30 via-transparent to-transparent"
        />
        <span className="absolute bottom-4 left-5 bg-primary px-3 py-2 text-[10px] font-black uppercase text-white">
          Programme / 0{index}
        </span>
      </div>
      <span
        aria-hidden="true"
        className={
          highlight
            ? "absolute -right-1 top-72 font-display text-9xl font-black text-white/[0.07] sm:top-80"
            : "absolute -right-1 top-72 font-display text-9xl font-black text-[#1c2b2c]/[0.05] sm:top-80"
        }
      >
        0{index}
      </span>
      <div className="relative flex min-h-[390px] flex-col p-6 sm:p-7">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <p
              className={
                highlight
                  ? "text-xs font-black uppercase text-primary"
                  : "text-xs font-black uppercase text-primary"
              }
            >
              {service.priceLabel}
            </p>
            <h3 className="mt-4 font-display text-3xl font-black leading-none">
              {service.name}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className={
              highlight
                ? "grid size-11 shrink-0 place-items-center border border-white/30 text-white"
                : "grid size-11 shrink-0 place-items-center bg-[#1c2b2c] text-white"
            }
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>

        <p className={highlight ? "leading-7 text-white/75" : "leading-7 text-text-secondary"}>
          {service.shortDescription}
        </p>

        <ul className="mt-7 grid gap-3">
          {service.features.map((feature) => (
            <li
              className={
                highlight
                  ? "flex gap-3 border-t border-white/15 pt-3 text-sm text-white/80"
                  : "flex gap-3 border-t border-border pt-3 text-sm text-text-secondary"
              }
              key={feature}
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 text-primary"
              />
              {feature}
            </li>
          ))}
        </ul>

        <Button
          className="mt-auto w-full"
          href={service.ctaHref}
          variant={highlight ? "inverse" : "secondary"}
        >
          {service.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
