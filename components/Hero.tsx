export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left: headline + CTAs */}
          <div className="lg:col-span-8">
            <p className="eyebrow mb-8">Fractional CFO Services</p>

            <h1 className="font-serif text-[2.5rem] sm:text-6xl lg:text-[5.25rem] leading-[1.02] tracking-tightest text-ink-900 text-balance">
              Senior financial leadership,{' '}
              <span className="italic font-light text-ink-700">
                without the senior salary.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-ink-600">
              We embed experienced CFOs into growing companies between $2M and
              $20M in revenue — so founders can stop guessing and start scaling
              with clarity.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
              <a href="#cta" className="btn-primary">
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
              <a href="#process" className="link-arrow">
                See how we work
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

            <p className="mt-10 flex items-center gap-3 text-sm text-ink-500">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
              Trusted by 40+ founder-led companies across SaaS, DTC, and
              professional services.
            </p>
          </div>

          {/* Right: stats column */}
          <aside
            className="lg:col-span-4 lg:border-l lg:border-ink-900/10 lg:pl-10"
            aria-label="Firm at a glance"
          >
            <dl className="grid grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-10">
              <Stat value="$2M–$20M" label="Revenue range we serve" />
              <Stat value="15+ yrs" label="Average CFO experience" />
              <Stat value="40+" label="Founder-led companies" />
              <Stat value="100%" label="Senior-led engagements" />
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-serif text-3xl sm:text-4xl text-ink-900 tracking-tight">
        {value}
      </dt>
      <dd className="mt-2 text-sm text-ink-500 leading-snug">{label}</dd>
    </div>
  );
}
