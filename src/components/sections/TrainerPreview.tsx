import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { trainer } from "@/data/trainer";

export function TrainerPreview() {
  return (
    <AnimatedSection className="relative overflow-hidden bg-[#dfe4e1] py-20 text-[#1c2b2c] lg:py-32">
      <p
        aria-hidden="true"
        className="absolute -bottom-10 -left-4 font-display text-[clamp(8rem,21vw,20rem)] font-black leading-none text-white/15"
      >
        COACH
      </p>
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
        <div className="visual-canvas relative min-h-[540px] sm:min-h-[700px]">
          <div className="tech-panel absolute inset-y-0 left-0 right-8 overflow-hidden border border-[#1c2b2c] bg-surface shadow-[16px_16px_0_#1c2b2c] sm:left-10">
            <Image
              alt="Trainer coaching a client in a calm gym setting."
              className="object-cover object-[78%_center] saturate-[0.92]"
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              src={trainer.image}
              unoptimized
            />
          </div>

          <div className="goal-float goal-float-3 absolute -left-5 top-[13%] border border-[#1c2b2c] bg-primary p-5 text-white shadow-[7px_7px_0_#1c2b2c] sm:left-0">
            <p className="text-[10px] font-black uppercase">Coaching style</p>
            <p className="mt-2 font-display text-2xl font-black leading-none">
              Clear.
              <br />
              Calm.
              <br />
              Human.
            </p>
          </div>

          <div className="goal-float goal-float-1 absolute bottom-[8%] right-0 max-w-[230px] border border-white/25 bg-[#1c2b2c] p-5 text-white shadow-[7px_7px_0_#3d7468]">
            <p className="text-[10px] font-black uppercase text-primary">
              The aim
            </p>
            <p className="mt-3 font-display text-xl font-black leading-tight">
              Leave every session knowing what comes next.
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-xs font-black uppercase">Meet your trainer</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.7rem,4.6vw,4.8rem)] font-black leading-[0.94] text-balance">
            Coaching that meets you where you are.
          </h2>
          <p className="mt-7 text-lg leading-8 text-[#1c2b2c]/75">
            Training should challenge you without making you feel lost or judged.
            Expect clear instruction, realistic planning, and consistent support.
          </p>

          <div className="mt-10 border-y border-[#1c2b2c] py-6">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-display text-3xl font-black">{trainer.name}</p>
                <p className="mt-2 font-bold">{trainer.title}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="size-8" />
            </div>
            <p className="mt-5 leading-7 text-[#1c2b2c]/75">
              {trainer.specialisations.join(" / ")}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold">
              <span>Experience: {trainer.yearsExperience}</span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" />
                {trainer.location}
              </span>
            </div>
          </div>

          <Button
            className="mt-8 border-[#1c2b2c] bg-transparent hover:bg-[#1c2b2c] hover:text-white"
            href="/about"
            variant="secondary"
          >
            Meet your trainer
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </Container>
    </AnimatedSection>
  );
}
