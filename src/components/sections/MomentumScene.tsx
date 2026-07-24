import Image from "next/image";
import { ArrowDownRight, Check, MoveUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Container } from "@/components/ui/Container";

const principles = [
  "Technique before intensity",
  "Progress you can actually measure",
  "A plan that flexes with your week",
];

export function MomentumScene() {
  return (
    <AnimatedSection className="scan-surface relative overflow-hidden bg-[#172a2f] py-20 text-white lg:py-32">
      <p
        aria-hidden="true"
        className="stroke-word absolute -right-8 top-4 font-display text-[clamp(8rem,23vw,21rem)] font-black leading-none"
      >
        FORM
      </p>
      <Container className="relative grid items-center gap-16 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="relative z-10">
          <p className="text-xs font-black uppercase text-primary">
            Coaching in motion
          </p>
          <h2 className="mt-5 max-w-xl font-display text-[clamp(2.8rem,5.8vw,6.2rem)] font-black leading-[0.9] text-balance">
            Good form.
            <span className="block text-primary">Real momentum.</span>
          </h2>
          <p className="mt-7 max-w-lg text-lg leading-8 text-white/70">
            Every session has a purpose. You learn what to do, why it matters,
            and how to keep progressing when life gets busy.
          </p>
          <ul className="mt-9 grid gap-4">
            {principles.map((principle) => (
              <li
                className="flex items-center gap-4 border-t border-white/15 pt-4 text-sm font-bold uppercase"
                key={principle}
              >
                <span className="grid size-7 place-items-center bg-primary text-white">
                  <Check aria-hidden="true" className="size-4" />
                </span>
                {principle}
              </li>
            ))}
          </ul>
        </div>

        <div className="visual-canvas relative min-h-[540px] sm:min-h-[680px]">
          <div className="tech-panel absolute inset-x-6 top-0 h-[72%] overflow-hidden border border-white/20 bg-[#263a39] shadow-[20px_20px_0_#3d7468] sm:left-16 sm:right-0">
            <Image
              alt="A hand selecting a dumbbell beside training equipment."
              className="object-cover transition duration-700 hover:scale-105"
              fill
              sizes="(min-width: 1024px) 52vw, 92vw"
              src="/images/equipment-detail-v2.webp"
              unoptimized
            />
          </div>

          <div className="goal-float goal-float-2 absolute bottom-0 left-0 h-[46%] w-[48%] overflow-hidden border-4 border-[#172a2f] bg-surface shadow-lift sm:w-[42%]">
            <Image
              alt="Trainer supporting a client during a strength session."
              className="object-cover object-[62%_42%]"
              fill
              sizes="(min-width: 1024px) 22vw, 42vw"
              src="/images/hero-trainer.png"
              unoptimized
            />
          </div>

          <div className="goal-float goal-float-4 absolute bottom-[8%] right-0 w-52 border border-white/25 bg-primary p-5 text-white shadow-[8px_8px_0_#ffffff] sm:w-64">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black uppercase">Session focus</p>
              <MoveUpRight aria-hidden="true" className="size-5" />
            </div>
            <p className="mt-8 font-display text-3xl font-black leading-none">
              Move well.
              <br />
              Then move more.
            </p>
          </div>

          <div className="goal-float goal-float-1 absolute right-[4%] top-6 hidden items-center gap-3 border border-[#1c2b2c] bg-white px-4 py-3 text-[#1c2b2c] shadow-[6px_6px_0_#1c2b2c] sm:flex">
            <span className="font-display text-2xl font-black">01</span>
            <span className="text-[10px] font-black uppercase">
              Learn
              <br />
              the movement
            </span>
            <ArrowDownRight aria-hidden="true" className="size-4 text-primary" />
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
