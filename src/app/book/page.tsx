import type { Metadata } from "next";
import {
  ArrowDownRight,
  Clock,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Submit a personal training consultation request and share your goals, experience, and availability.",
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return (
    <>
      <PageHero
        copy="Share your goals and availability. Adrian will review your request personally and follow up to confirm the best next step."
        eyebrow="Consultation"
        ghost="Start"
        image="/images/equipment-detail-v2.webp"
        imageAlt="Training equipment in a bright personal training studio."
        title="Let’s build your plan."
      />

      <AnimatedSection className="overflow-hidden bg-[#dfe4e1] py-20 text-[#1c2b2c] lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
            <aside className="grid content-start gap-8 lg:sticky lg:top-28 lg:self-start">
              <div>
                <p className="text-xs font-black uppercase">What happens next</p>
                <h2 className="mt-5 font-display text-[clamp(2.7rem,5vw,5.2rem)] font-black leading-[0.9] text-balance">
                  Talk first. Train second.
                </h2>
                <p className="mt-6 text-lg leading-8 text-[#1c2b2c]/70">
                  Adrian reviews every request manually, then contacts you using
                  your preferred method before anything is confirmed.
                </p>
              </div>

              <div className="grid grid-cols-2 border-y border-[#1c2b2c] py-6">
                <div className="border-r border-[#1c2b2c] pr-5">
                  <Clock aria-hidden="true" className="size-6" />
                  <p className="mt-4 text-[10px] font-black uppercase">Duration</p>
                  <p className="mt-1 font-display text-2xl font-black">
                    {siteConfig.consultationDuration}
                  </p>
                </div>
                <div className="pl-5">
                  <p className="text-[10px] font-black uppercase">Consultation</p>
                  <p className="mt-4 font-display text-3xl font-black">S$35</p>
                  <p className="mt-1 text-sm text-[#1c2b2c]/65">
                    Credited to your first package
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-black">
                    Contact directly
                  </h2>
                  <ArrowDownRight aria-hidden="true" className="size-6" />
                </div>
                <div className="mt-5 grid border-t border-[#1c2b2c] text-sm font-bold">
                  <ContactLink
                    href={`mailto:${siteConfig.email}`}
                    icon={Mail}
                    label={siteConfig.email}
                  />
                  <ContactLink
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    icon={Phone}
                    label={siteConfig.phone}
                  />
                  <ContactLink
                    external
                    href={siteConfig.whatsapp}
                    icon={MessageCircle}
                    label="WhatsApp Adrian"
                  />
                </div>
              </div>
            </aside>

            <ConsultationForm />
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

function ContactLink({
  href,
  label,
  icon: Icon,
  external = false,
}: {
  href: string;
  label: string;
  icon: typeof Mail;
  external?: boolean;
}) {
  return (
    <a
      className="flex min-h-14 items-center justify-between gap-3 border-b border-[#1c2b2c] py-3 transition hover:bg-primary hover:px-3 hover:text-white"
      href={href}
      rel={external ? "noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      <span className="inline-flex items-center gap-3">
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </span>
      <ArrowDownRight aria-hidden="true" className="size-4" />
    </a>
  );
}
