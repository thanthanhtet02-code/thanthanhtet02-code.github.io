import { faqs } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const previewQuestions = [
  "Is personal training suitable for beginners?",
  "What happens during the first consultation?",
  "Do I need a gym membership?",
  "Do you provide online coaching?",
  "How often should I train?",
];

const previewFaqs = previewQuestions.map((question) => {
  const match =
    faqs.find((item) => item.question === question) ??
    (question === "Do you provide online coaching?"
      ? {
          id: "online-coaching-preview",
          category: "Online coaching",
          question,
          answer:
            "Yes. Online coaching is available for clients who want structured programming, accountability, and support while training independently.",
        }
      : faqs[0]);
  return match;
});

export function FAQPreview() {
  return (
    <AnimatedSection className="section-spacing bg-surface-muted">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionHeading
            action={
              <Button href="/faq" variant="secondary">
                Read Full FAQ
              </Button>
            }
            intro="Clear answers before you enquire, with careful health and safety guidance."
            title="Questions before you start?"
          />
          <Accordion items={previewFaqs} />
        </div>
      </Container>
    </AnimatedSection>
  );
}
