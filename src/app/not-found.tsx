import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page could not be found.",
};

export default function NotFound() {
  return (
    <Container className="section-spacing">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,4vw,4rem)] font-bold leading-[1.02]">
          This page could not be found.
        </h1>
        <p className="mt-5 leading-7 text-text-secondary">
          The page may have moved, or the link may be incorrect.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Return Home</Button>
          <Button href="/coaching" variant="secondary">
            View Coaching
          </Button>
        </div>
      </div>
    </Container>
  );
}
