import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  copy: string;
  ghost?: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  accent?: "lime" | "coral";
  className?: string;
};

const accentStyles = {
  lime: "text-primary",
  coral: "text-primary",
};

export function PageHero({
  eyebrow,
  title,
  copy,
  ghost,
  image,
  imageAlt = "",
  imageClassName,
  accent = "lime",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "scan-surface relative isolate min-h-[500px] overflow-hidden border-b border-[#1c2b2c] bg-[#172a2f] text-white",
        className,
      )}
    >
      {image ? (
        <Image
          alt={imageAlt}
          className={cn("object-cover", imageClassName)}
          fill
          priority
          sizes="100vw"
          src={image}
          unoptimized
        />
      ) : null}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          image ? "bg-[#142426]/60" : "page-hero-grid bg-[#172a2f]",
        )}
      />
      <div className="page-hero-grid absolute inset-0 opacity-45" aria-hidden="true" />

      <p
        aria-hidden="true"
        className="hero-ghost absolute inset-x-0 top-6 overflow-hidden whitespace-nowrap font-display text-[clamp(7rem,20vw,18rem)] font-black uppercase leading-none"
      >
        {ghost ?? eyebrow}
      </p>

      <Container className="relative flex min-h-[500px] flex-col justify-end pb-14 pt-24 sm:pb-16 lg:min-h-[590px] lg:pb-20">
        <div className="max-w-5xl">
          {eyebrow ? (
            <p
              className={cn(
                "text-xs font-black uppercase",
                accentStyles[accent],
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-5 font-display text-[clamp(3rem,7.4vw,7.8rem)] font-black leading-[0.86] text-balance">
            {title}
          </h1>
          <div
            className={cn(
              "mt-7 max-w-2xl border-l-2 pl-5 sm:pl-7",
              "border-primary",
            )}
          >
            <p className="text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              {copy}
            </p>
          </div>
        </div>

        <div className="absolute bottom-7 right-5 hidden items-center gap-3 text-xs font-black uppercase text-white/60 sm:flex lg:right-12">
          <span>Explore</span>
          <ArrowDownRight aria-hidden="true" className="size-4" />
        </div>
      </Container>
    </section>
  );
}
