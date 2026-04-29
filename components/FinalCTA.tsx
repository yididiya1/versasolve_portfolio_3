export default function FinalCTA() {
  return (
    <section id="cta" className="section bg-ink-900 text-cream-50 relative overflow-hidden">
      {/* subtle accent line */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
      />

      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-8 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            <span className="inline-block h-px w-6 bg-gold-400" />
            Start the conversation
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.05] tracking-tightest text-cream-50 text-balance">
            Ready for senior finance leadership{' '}
            <span className="italic font-light text-cream-200">in your business?</span>
          </h2>
          <p className="mt-8 text-lg sm:text-xl text-cream-200 max-w-2xl mx-auto leading-relaxed">
            Book a 30-minute strategy call. No pitch — just a conversation about
            where you are and whether we are the right fit.
          </p>

          <div className="mt-12 flex flex-col items-center gap-5">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-cream-50 px-7 py-4 text-sm font-medium text-ink-900 transition-all duration-200 hover:bg-cream-100 hover:translate-y-[-1px]"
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
            <p className="text-sm text-cream-300/85">
              Or email us directly:{' '}
              <a
                href="mailto:hello@meridiancfo.com"
                className="text-cream-50 underline underline-offset-4 decoration-cream-50/30 hover:decoration-cream-50"
              >
                hello@meridiancfo.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
