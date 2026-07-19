"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { faqItems } from "@/data/faq";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
          Domande frequenti
        </h2>

        <div className="mt-10 divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-navy-950 sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 text-xl text-gold-600 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-ink-700">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
