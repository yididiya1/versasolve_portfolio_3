const QUALIFIERS = [
  {
    n: '01',
    title: 'Revenue between $2M and $20M',
    body: 'Past first traction, before a full-time CFO is the right hire. The window where strategic finance creates the most leverage.',
  },
  {
    n: '02',
    title: 'Founder-led, growth-focused',
    body: 'You make the calls. You want a partner who will sit beside you in the rooms that matter — not a vendor who sends decks.',
  },
  {
    n: '03',
    title: 'Ready for strategic finance, not just bookkeeping',
    body: 'Your books are in order. What you need now is forecasting, capital strategy, and a finance function that drives decisions.',
  },
];

export default function WhoWeWorkWith() {
  return (
    <section className="section" id="who">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">Who we work with</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
            Built for the stage between{' '}
            <span className="italic font-light text-ink-700">scrappy and scaled.</span>
          </h2>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-900/10 border border-ink-900/10">
          {QUALIFIERS.map((q) => (
            <article key={q.n} className="bg-cream-50 p-8 lg:p-10">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-sm text-gold-600">{q.n}</span>
                <span className="h-px flex-1 bg-ink-900/15" />
              </div>
              <h3 className="mt-6 font-serif text-2xl text-ink-900 leading-snug">
                {q.title}
              </h3>
              <p className="mt-4 text-ink-600 leading-relaxed">{q.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
