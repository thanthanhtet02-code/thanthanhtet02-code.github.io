import Image from "next/image";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { testimonials } from "@/data/testimonials";

const storyColors = [
  "bg-primary text-white",
  "bg-[#1c2b2c] text-white",
  "bg-white text-[#1c2b2c]",
];

export function TestimonialsPreview() {
  return (
    <AnimatedSection className="scan-surface overflow-hidden bg-[#172a2f] py-20 text-white lg:py-32">
      <Container>
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase text-primary">
              Client stories
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.7rem,6vw,6.4rem)] font-black leading-[0.88] text-balance">
              Progress is personal.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-white/65">
              Confidence, consistency, strength, and a better relationship with
              movement all count.
            </p>
            <Button
              className="mt-6 border-white/25 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#1c2b2c]"
              href="/results"
              variant="secondary"
            >
              Explore client stories
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              className={`group relative min-h-[540px] overflow-hidden border border-white/20 ${
                index === 1 ? "md:translate-y-12" : ""
              }`}
              key={testimonial.id}
            >
              {testimonial.image ? (
                <Image
                  alt={`${testimonial.name} during a strength training session.`}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  sizes="(min-width: 768px) 32vw, 92vw"
                  src={testimonial.image}
                  unoptimized
                />
              ) : null}
              <div
                className={`absolute inset-x-4 bottom-4 p-5 shadow-[7px_7px_0_#3d7468] ${
                  storyColors[index % storyColors.length]
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase">
                      {testimonial.resultCategory}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-black">
                      {testimonial.name}
                    </h3>
                  </div>
                  <MoveUpRight
                    aria-hidden="true"
                    className="size-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-6 opacity-75">
                  “{testimonial.quote}”
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
