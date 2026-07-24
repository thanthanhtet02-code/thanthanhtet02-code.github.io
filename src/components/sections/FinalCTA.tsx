import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type FinalCTAProps = {
  title?: string;
  copy?: string;
};

export function FinalCTA({
  title = "Ready to move?",
  copy = "Book an initial consultation to talk through your goals, experience, and preferred training schedule.",
}: FinalCTAProps) {
  return (
    <AnimatedSection className="cta-stage relative overflow-hidden border-y border-[#1c2b2c] bg-primary py-20 text-white lg:py-28">
      <p
        aria-hidden="true"
        className="absolute -bottom-8 right-0 font-display text-[clamp(8rem,22vw,21rem)] font-black leading-none text-white/[0.09]"
      >
        GO
      </p>
      <Container className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-xs font-black uppercase">Start your enquiry</p>
          <h2 className="mt-5 max-w-5xl font-display text-[clamp(3.2rem,8vw,8.5rem)] font-black leading-[0.82] text-balance">
            {title}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/75">
            {copy}
          </p>
        </div>
        <div className="goal-float goal-float-2 flex flex-col items-start lg:items-end">
          <ArrowUpRight
            aria-hidden="true"
            className="mb-7 hidden size-20 lg:block"
          />
          <Button
            className="border-white bg-[#1c2b2c] px-7 py-4 text-white shadow-[7px_7px_0_#ffffff] hover:bg-white hover:text-[#1c2b2c]"
            href="/book"
          >
            <CalendarCheck aria-hidden="true" className="size-4" />
            Book your consultation
          </Button>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70 lg:text-right">
            No pressure. Ask questions and decide whether the coaching is right
            for you.
          </p>
        </div>
      </Container>
    </AnimatedSection>
  );
}
