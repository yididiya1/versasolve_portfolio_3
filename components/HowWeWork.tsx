const STEPS = [
  {
    n: '01',
    title: 'Discovery Call',
    body: 'We learn your business, goals, and the pressure points you are actually feeling — not the ones on a generic intake form.',
  },
  {
    n: '02',
    title: 'Engagement Design',
    body: 'We scope the right level of involvement — typically five to twenty hours per week — and match you with the CFO whose operator background fits your stage.',
  },
  {
    n: '03',
    title: 'Embedded Leadership',
    body: 'Your CFO joins your leadership rhythm — board meetings, exec syncs, investor calls — as part of the team, not a vendor.',
  },
  {
    n: '04',
    title: 'Strategic Reviews',
    body: 'Quarterly check-ins on what is working, what is not, and where to recalibrate. The engagement evolves as the business does.',
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">How we work</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
            A senior CFO,{' '}
            <span className="italic font-light text-ink-700">embedded in your business.</span>
          </h2>
        </div>

        <div className="mt-16 lg:mt-24">
          <div className="hidden lg:block relative">
            <div className="absolute left-0 right-0 top-[26px] h-px bg-ink-900/10" />
            <ol role="list" className="grid grid-cols-4 gap-10">
              {STEPS.map((s) => (
                <li key={s.n} className="relative">
                  <div className="flex items-center">
                    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-cream-50 border border-ink-900/15 font-serif text-sm text-ink-900">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-7 font-serif text-xl text-ink-900 leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <ol role="list" className="lg:hidden space-y-10">
            {STEPS.map((s, i) => (
              <li key={s.n} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-cream-50 border border-ink-900/15 font-serif text-sm text-ink-900">
                    {s.n}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-ink-900/10" />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="font-serif text-xl text-ink-900 leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
