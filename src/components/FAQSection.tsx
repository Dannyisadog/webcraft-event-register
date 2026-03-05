"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faqItems } from "@/data/siteData";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="space-y-3">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            key={item.question}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <button
              type="button"
              onClick={() =>
                setOpenIndex((prev) => (prev === index ? null : index))
              }
              className="flex w-full items-center justify-between text-left"
              aria-expanded={isOpen}
            >
              <span className="font-heading text-base font-semibold text-slate-900">
                {item.question}
              </span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`text-sm text-teal-700 transition ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
