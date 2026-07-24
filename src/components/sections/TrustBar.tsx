import { Asterisk } from "lucide-react";

const trustItems = [
  "Certified coaching",
  "Personalised programmes",
  "Beginner-friendly support",
  "Online and in-person",
];

export function TrustBar() {
  return (
    <section
      aria-label="Coaching highlights"
      className="overflow-hidden border-y border-[#1c2b2c]/20 bg-white py-4 text-[#1c2b2c]"
    >
      <div className="marquee-track flex min-w-max items-center">
        {[...trustItems, ...trustItems, ...trustItems].map((item, index) => (
          <div
            className="flex items-center gap-5 px-5 font-display text-sm font-black uppercase sm:text-base"
            key={`${item}-${index}`}
          >
            <span>{item}</span>
            <Asterisk aria-hidden="true" className="size-5 text-accent" />
          </div>
        ))}
      </div>
    </section>
  );
}
