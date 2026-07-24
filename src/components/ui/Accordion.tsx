"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types";

type AccordionProps = {
  items: FAQItem[];
  allowMultiple?: boolean;
};

export function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(items[0] ? [items[0].id] : []);

  function toggle(id: string) {
    setOpen((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      return allowMultiple ? [...current, id] : [id];
    });
  }

  return (
    <div className="divide-y divide-[#1c2b2c] border-y border-[#1c2b2c]">
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const buttonId = `${item.id}-button`;
        const panelId = `${item.id}-panel`;

        return (
          <div key={item.id}>
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="flex min-h-[72px] w-full items-center justify-between gap-4 px-3 py-5 text-left font-display text-lg font-black text-text-primary transition hover:bg-primary hover:px-5 hover:text-white sm:px-5 sm:text-xl"
                id={buttonId}
                onClick={() => toggle(item.id)}
                type="button"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-primary transition-transform",
                    isOpen ? "rotate-180" : "",
                  )}
                />
              </button>
            </h3>
            <div
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
              id={panelId}
              role="region"
            >
              <div className="overflow-hidden">
                <p className="px-3 pb-6 pt-1 text-sm leading-7 text-text-secondary sm:px-5 sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
