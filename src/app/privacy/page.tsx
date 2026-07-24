import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy information for consultation enquiries and website use.",
  alternates: {
    canonical: "/privacy",
  },
};

const sections = [
  {
    title: "Information collected",
    copy: "The website may collect contact details, consultation enquiry details, preferred contact method, availability, and any message you choose to submit.",
  },
  {
    title: "How information is used",
    copy: "Information is used to respond to consultation requests, provide service information, manage enquiries, and improve the website experience.",
  },
  {
    title: "Contact and consultation enquiries",
    copy: "Submitting the consultation form does not confirm a booking. The trainer reviews the request and follows up manually using the preferred contact method you selected.",
  },
  {
    title: "Website analytics",
    copy: "Analytics may be added later to understand broad website usage. Form field values should not be sent to analytics providers.",
  },
  {
    title: "Cookies",
    copy: "Essential cookies may be used for website operation. Optional analytics cookies are used only where consent is required and provided.",
  },
  {
    title: "Data sharing",
    copy: "Personal information should not be sold. It may be shared with service providers only where needed to respond to enquiries or operate the website.",
  },
  {
    title: "Data retention",
    copy: "Consultation information should be retained only for as long as needed for enquiry handling, business records, and legal obligations.",
  },
  {
    title: "Security",
    copy: "Reasonable steps should be used to protect submitted information, but no website transmission can be guaranteed as completely secure.",
  },
  {
    title: "User rights",
    copy: "Depending on location, users may have rights to access, correct, delete, or restrict the use of personal information.",
  },
  {
    title: "Policy updates",
    copy: "This policy may be updated when services, technology, or legal requirements change.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        copy="How Form & Focus collects, uses, protects, and responds to requests involving your personal information."
        eyebrow="Privacy"
        ghost="Data"
        title="Your information, handled clearly."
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
            <h2 className="font-display text-2xl font-bold">Contact information</h2>
            <p className="mt-3 leading-8 text-text-secondary">
              Questions about this policy can be sent to{" "}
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
