const CASES = [
  {
    tag: 'SaaS · Series A',
    challenge:
      'Founder was raising a Series B without a defensible financial model and against eroding investor confidence.',
    metric: '$12M',
    metricLabel: 'Series B raised',
    detail:
      'Rebuilt the operating model and investor narrative; closed a $12M Series B in 7 months.',
  },
  {
    tag: 'DTC brand · $8M revenue',
    challenge:
      'Profitable on paper, cash-poor in practice — gross margin had been quietly decaying for four quarters.',
    metric: '32% → 47%',
    metricLabel: 'Gross margin lift',
    detail:
      'Rebuilt unit economics and pricing; drove gross margin from 32% to 47% in 18 months.',
  },
  {
    tag: 'Professional services',
    challenge:
      'Healthy P&L masked a working-capital problem that was about to force a credit-line draw.',
    metric: '$1.4M',
    metricLabel: 'Working capital freed',
    detail:
      'Reduced cash conversion cycle by 22 days, freeing $1.4M without raising a dollar of new capital.',
  },
];

export default function Results() {
  return (
    <section id="results" className="section bg-ink-900 text-cream-50">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
              <span className="inline-block h-px w-6 bg-gold-400" />
              Results
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-cream-50 text-balance">
              Outcomes,{' '}
              <span className="italic font-light text-cream-200">not hours.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-cream-200 leading-relaxed">
              We measure ourselves the same way you measure your business —
              by what changes in the numbers after we are in the room.
            </p>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-cream-50/10 border border-cream-50/10">
          {CASES.map((c) => (
            <article
              key={c.tag}
              className="bg-ink-900 p-8 sm:p-10 lg:p-12 flex flex-col"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-gold-400">
                {c.tag}
              </p>
              <p className="mt-6 text-cream-200 leading-relaxed">
                {c.challenge}
              </p>

              <div className="mt-10 pt-8 border-t border-cream-50/15">
                <div className="font-serif text-5xl sm:text-6xl text-cream-50 tracking-tight leading-none">
                  {c.metric}
                </div>
                <div className="mt-3 text-sm text-gold-400 uppercase tracking-[0.16em]">
                  {c.metricLabel}
                </div>
              </div>

              <p className="mt-6 text-sm text-cream-300/85 leading-relaxed">
                {c.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-t border-cream-50/10 pt-10">
          <p className="text-cream-200 max-w-xl">
            These are representative engagements. Specific numbers and
            references are shared in the discovery call.
          </p>
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-cream-50 px-6 py-3.5 text-sm font-medium text-ink-900 transition-all duration-200 hover:bg-cream-100 hover:translate-y-[-1px]"
          >
            Book a Strategy Call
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
      </div>
    </section>
  );
}
