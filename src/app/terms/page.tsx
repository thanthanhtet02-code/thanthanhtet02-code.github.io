import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Cancellation Policy",
  description:
    "Service terms covering bookings, payments, cancellations, refunds, and client responsibilities.",
  alternates: {
    canonical: "/terms",
  },
};

const sections = [
  {
    title: "Service scope",
    copy: "Services may include consultation, one-to-one personal training, and online coaching as agreed with the trainer.",
  },
  {
    title: "Consultation requests",
    copy: "Submitting an enquiry does not confirm a consultation or training booking. The trainer will follow up manually.",
  },
  {
    title: "Session booking",
    copy: "Session dates, times, locations, and formats must be confirmed directly with the trainer.",
  },
  {
    title: "Payments",
    copy: "Payment is accepted by PayNow, bank transfer, or major credit and debit cards. Sessions and packages must be paid before the first booked session.",
  },
  {
    title: "Package validity",
    copy: "Five-session packages are valid for 8 weeks and ten-session packages for 16 weeks from the first session, unless agreed otherwise in writing.",
  },
  {
    title: "Rescheduling",
    copy: "Rescheduling depends on trainer availability and the agreed cancellation terms.",
  },
  {
    title: "Late cancellation",
    copy: "Please provide at least 24 hours notice. Sessions cancelled with less notice may be charged in full, except where Adrian agrees that exceptional circumstances apply.",
  },
  {
    title: "No-show policy",
    copy: "A missed session without notice is charged in full and deducted from the active package.",
  },
  {
    title: "Refund policy",
    copy: "Unused sessions may be reviewed for a partial refund within 14 days of purchase. Completed sessions and payment processing fees are not refundable.",
  },
  {
    title: "Client responsibilities",
    copy: "Clients are responsible for arriving prepared, communicating relevant information, following safety instructions, and asking questions when unsure.",
  },
  {
    title: "Health and medical responsibility",
    copy: "Personal training is not medical treatment. Clients should seek medical advice before starting if they have injuries, medical conditions, symptoms, or concerns.",
  },
  {
    title: "Trainer responsibilities",
    copy: "The trainer should provide professional instruction, reasonable care, clear communication, and programme adjustments within the agreed service scope.",
  },
  {
    title: "Limitation of liability",
    copy: "Clients participate voluntarily and remain responsible for communicating relevant health information. Nothing in these terms excludes liability that cannot lawfully be excluded.",
  },
  {
    title: "Intellectual property",
    copy: "Training programmes, materials, and website content may not be copied or redistributed without permission.",
  },
  {
    title: "Changes to services",
    copy: "Services, pricing, and availability may change. Confirm current details with the trainer before booking.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        accent="coral"
        copy="The practical details covering bookings, payments, cancellations, packages, and your responsibilities as a client."
        eyebrow="Service terms"
        ghost="Terms"
        title="Clear terms. No surprises."
      />

      <section className="section-spacing">
        <Container className="max-w-4xl">
          <div className="border-t border-[#1c2b2c]">
            {sections.map((section, index) => (
              <article
                className="grid gap-4 border-b border-[#1c2b2c] py-7 sm:grid-cols-[70px_0.7fr_1.3fr]"
                key={section.title}
              >
                <span className="font-display text-lg font-black text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-2xl font-black">{section.title}</h2>
                <p className="leading-8 text-text-secondary">{section.copy}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h2 className="font-display text-2xl font-bold">Contact details</h2>
            <p className="mt-3 leading-8 text-text-secondary">
              Service questions can be sent to{" "}
              <a className="font-semibold text-primary" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
