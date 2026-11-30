"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is Mockoraa?",
    answer:
      "Mockoraa connects candidates with experienced industry professionals for one-to-one mock interviews. You choose an expert, book a time, and practise a realistic interview before the one that counts.",
  },
  {
    question: "Who can book a mock interview?",
    answer:
      "Anyone can browse the expert marketplace. A candidate account is required to request and book a session, so your booking, payment, and feedback stay in one place.",
  },
  {
    question: "How do I choose an expert?",
    answer:
      "Filter the marketplace by industry, role, interview type, candidate level, and language. Every profile shows their professional background, interview expertise, and available times before you request a session.",
  },
  {
    question: "What happens during a mock interview?",
    answer:
      "You meet your expert one-to-one in a video session at the booked time. The expert runs the interview for your target role, so the questions and format reflect the role you are preparing for.",
  },
  {
    question: "Will I receive feedback after the session?",
    answer:
      "Yes. After a completed session, your expert submits structured feedback covering your strengths, the gaps they noticed, and the areas to work on next. The report is attached to your booking.",
  },
  {
    question: "Can I become an interview expert?",
    answer:
      "If you have relevant professional experience, you can apply to join the expert panel. Every application is reviewed by the Mockoraa team before candidates can book you.",
  },
  {
    question: "How do bookings work?",
    answer:
      "You request an open time and the expert has two hours to approve or decline. If approved, you complete payment within one hour to confirm the session. Mockoraa currently uses mock payments while the payment flow is being finalised.",
  },
];

export function LandingFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border-y border-border">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        const panelId = `landing-faq-panel-${index}`;
        const triggerId = `landing-faq-trigger-${index}`;

        return (
          <div
            key={faq.question}
            className="border-b border-border last:border-b-0"
          >
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="group flex w-full items-start justify-between gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:gap-6 sm:py-6"
              >
                <span className="flex min-w-0 items-start gap-4 sm:gap-5">
                  <span
                    className={`mt-1 font-mono text-[10px] font-medium tabular-nums transition-colors ${
                      open ? "text-terracotta-600" : "text-muted/60"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-[16px] font-semibold leading-snug tracking-tight transition-colors sm:text-xl ${
                      open
                        ? "text-primary-800"
                        : "text-foreground group-hover:text-primary-700"
                    }`}
                  >
                    {faq.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    open
                      ? "border-primary-700 bg-primary-700 text-white"
                      : "border-border-strong text-muted group-hover:border-primary-400 group-hover:text-primary-700"
                  }`}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={`absolute h-3 w-px bg-current transition-transform duration-300 ${
                      open ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  aria-hidden={!open}
                  className="max-w-2xl border-l border-terracotta-200 pb-6 pl-4 pr-2 text-sm leading-relaxed text-muted sm:ml-[2.55rem] sm:pl-5 sm:text-[15px]"
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
