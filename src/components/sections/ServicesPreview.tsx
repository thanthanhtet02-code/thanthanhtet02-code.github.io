import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { ServiceRail } from "@/components/sections/ServiceRail";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <AnimatedSection className="relative overflow-hidden bg-[#eeece6] py-20 lg:py-32">
      <Container>
        <div className="mb-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase text-accent">
              Choose your support
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,6vw,6.5rem)] font-black leading-[0.88] text-balance">
              Coaching that fits the way you live.
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-xl text-lg leading-8 text-text-secondary">
              Six ways to train, from a focused movement lab to long-term
              one-to-one support.
            </p>
            <Button className="mt-6" href="/coaching" variant="secondary">
              Compare coaching options
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>

        <ServiceRail services={services} />
      </Container>
    </AnimatedSection>
  );
}
