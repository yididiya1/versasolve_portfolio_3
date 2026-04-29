'use client';

import { useState } from 'react';

const QA = [
  {
    q: 'How is this different from hiring a full-time CFO?',
    a: 'A senior, full-time CFO costs $300K–$500K all-in, plus the time and risk of recruiting one. A Meridian engagement gives you the same caliber of leader, embedded part-time at the level your business actually requires today — and scales up or out as you grow into a full-time hire.',
  },
  {
    q: 'What does an engagement typically cost?',
    a: 'Most engagements run between $9,000 and $24,000 per month, depending on hours and scope. We share specific pricing on the discovery call once we understand the work. We do not bill hourly — engagements are scoped to outcomes.',
  },
  {
    q: 'How long are engagements?',
    a: 'Three months minimum to do work that matters. Most clients stay 12–24 months, through a fundraise, an integration, or a transition into a full-time hire. Some stay indefinitely as a board-level finance partner.',
  },
  {
    q: 'Will I work with the same CFO throughout?',
    a: 'Yes. You are matched with one partner who owns the relationship end to end. We never rotate staff, sub out work to juniors, or hand you off mid-engagement. If your needs shift, your partner stays — the scope adjusts around them.',
  },
  {
    q: "What's the difference between a fractional CFO and a controller or bookkeeper?",
    a: 'A bookkeeper records what happened. A controller closes the books and runs accounting. A CFO decides what the business should do next based on the numbers — capital strategy, pricing, margin, fundraising, exit. We work alongside whichever accounting function you have; we do not replace it.',
  },
  {
    q: 'How quickly can we start?',
    a: 'From first call to embedded CFO, typically 10–14 days. Discovery call within a week, partner match within three days of that, and a first working session inside two weeks of contract signature.',
  },
  {
    q: 'Do you work with pre-revenue companies?',
    a: 'Rarely. Our model is built for $2M+ in revenue, where there is enough operating reality for senior finance leadership to compound. Earlier than that, we will tell you so and point you to better-fit resources.',
  },
  {
    q: 'Can you help us prepare for an exit?',
    a: 'Yes — exit and transition readiness is one of our four core practice areas. Most exit work begins 12–36 months before a transaction; the earlier we start, the more leverage you have on valuation and terms.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">FAQ</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
              Common{' '}
              <span className="italic font-light text-ink-700">questions.</span>
            </h2>
            <p className="mt-6 text-lg text-ink-600 leading-relaxed">
              The questions founders ask before booking a call. If yours is not
              here, send us a note — we answer them all directly.
            </p>
            <a
              href="mailto:hello@meridiancfo.com"
              className="mt-8 link-arrow"
            >
              hello@meridiancfo.com
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="square" />
              </svg>
            </a>
          </div>

          <div className="lg:col-span-7">
            <ul role="list" className="border-t border-ink-900/10">
              {QA.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q} className="border-b border-ink-900/10">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left group"
                    >
                      <span className="font-serif text-lg sm:text-xl text-ink-900 leading-snug pr-4">
                        {item.q}
                      </span>
                      <span
                        className={`mt-1.5 flex-none flex h-6 w-6 items-center justify-center text-ink-700 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <path d="M8 2v12M2 8h12" strokeLinecap="square" />
                        </svg>
                      </span>
                    </button>
                    <div
                      id={`faq-${i}`}
                      hidden={!isOpen}
                      className="pb-6 pr-12 text-ink-600 leading-relaxed"
                    >
                      {item.a}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
