import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="motion-card rounded-card border border-border bg-surface p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <span className="grid size-11 place-items-center bg-primary text-white">
          <Quote aria-hidden="true" className="size-5" />
        </span>
        {testimonial.isPlaceholder ? (
          <span className="border border-primary bg-primary-soft px-3 py-1 text-xs font-black uppercase text-primary">
            Placeholder
          </span>
        ) : null}
      </div>
      <blockquote className="text-lg leading-8 text-text-primary">
        {testimonial.quote}
      </blockquote>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-semibold">{testimonial.name}</p>
        <p className="mt-1 text-sm text-text-secondary">{testimonial.service}</p>
      </div>
    </article>
  );
}
