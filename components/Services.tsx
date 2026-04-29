const SERVICES = [
  {
    title: 'Strategic Financial Planning',
    body: 'A finance function that sees around corners. We turn the messy reality of a growing business into models you can actually run decisions through.',
    deliverables: [
      'Forecasting & scenario models',
      'Operating plans & budget reviews',
      'Board-ready financial reporting',
    ],
  },
  {
    title: 'Fundraising & Investor Relations',
    body: 'We sit on your side of the table when it matters most — translating your business into the numbers and narrative investors fund.',
    deliverables: [
      'Pitch deck financials & data room',
      'Diligence preparation & response',
      'Investor updates & cap table strategy',
    ],
  },
  {
    title: 'Cash Flow & Operational Finance',
    body: 'The day-to-day mechanics of a healthy business. We make sure the runway you think you have is the runway you actually have.',
    deliverables: [
      '13-week cash runway management',
      'Unit economics & contribution margin',
      'Pricing strategy & gross-margin work',
    ],
  },
  {
    title: 'Exit & Transition Readiness',
    body: 'Whether you are 12 months or three years out, we get the financial story positioned for the outcome you want — quietly, in the background.',
    deliverables: [
      'M&A preparation & sell-side support',
      'Financial cleanup & QoE prep',
      'Valuation positioning & negotiation',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-cream-100">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">Services</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
            What a Meridian CFO does for{' '}
            <span className="italic font-light text-ink-700">your business.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-600 leading-relaxed">
            Four areas where senior finance leadership compounds. Most engagements
            blend two or three; the mix evolves with your stage.
          </p>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-900/10 border border-ink-900/10">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="bg-cream-50 p-8 sm:p-10 lg:p-12 group transition-colors hover:bg-cream-100"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-sm text-gold-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-ink-500">
                  Service
                </span>
              </div>
              <h3 className="mt-8 font-serif text-2xl sm:text-3xl text-ink-900 leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="mt-4 text-ink-600 leading-relaxed">{s.body}</p>

              <ul role="list" className="mt-8 space-y-3 border-t border-ink-900/10 pt-6">
                {s.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-sm text-ink-700"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-1 h-3 w-3 flex-none text-gold-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M3 8l3 3 7-7" strokeLinecap="square" />
                    </svg>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
