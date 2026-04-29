import Avatar from './Avatar';

const TEAM = [
  {
    name: 'Eleanor Voss',
    title: 'Managing Partner',
    bio: 'Former CFO at a Series C SaaS platform (acquired 2021). 22 years across venture-backed software and operating finance.',
    prior: ['Northvale', 'Aperture', 'Quill Labs'],
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=720&h=900&fit=crop&crop=faces&auto=format&q=80',
  },
  {
    name: 'Marcus Halloran',
    title: 'Partner — Capital Strategy',
    bio: 'Led finance through three Series B raises and two strategic exits. 18 years in growth-stage operating roles before joining Meridian.',
    prior: ['Linden & Co.', 'Harborline', 'Westmark'],
    photo:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=720&h=900&fit=crop&crop=faces&auto=format&q=80',
  },
  {
    name: 'Priya Ramanathan',
    title: 'Partner — DTC & Consumer',
    bio: 'Took a $40M consumer brand from gross-margin crisis to a clean strategic exit. 16 years across DTC, retail, and operations finance.',
    prior: ['Rowan', 'Northvale', 'Aperture'],
    photo:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=720&h=900&fit=crop&crop=faces&auto=format&q=80',
  },
  {
    name: 'James Okonkwo',
    title: 'Partner — Services & Ops',
    bio: 'Built the finance function at two professional services firms through scale events. 15 years in ops-heavy, working-capital-sensitive businesses.',
    prior: ['Westmark', 'Harborline', 'Quill Labs'],
    photo:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=720&h=900&fit=crop&crop=faces&auto=format&q=80',
  },
];

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">The team</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
              CFOs with{' '}
              <span className="italic font-light text-ink-700">operator experience.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink-600 leading-relaxed">
              Every Meridian partner has carried the title in a real,
              venture-backed business through a real scale event — fundraises,
              re-pricings, exits, and the quiet quarters in between.
            </p>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
          {TEAM.map((m) => (
            <article key={m.name}>
              <Avatar name={m.name} src={m.photo} />
              <div className="mt-6">
                <h3 className="font-serif text-xl text-ink-900 leading-tight">
                  {m.name}
                </h3>
                <p className="mt-1 text-sm text-gold-600">{m.title}</p>
                <p className="mt-4 text-sm text-ink-600 leading-relaxed">
                  {m.bio}
                </p>
                <div className="mt-5 pt-5 border-t border-ink-900/10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-ink-500">
                    Previously
                  </p>
                  <ul
                    role="list"
                    className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-serif text-sm text-ink-700/80"
                  >
                    {m.prior.map((p, i) => (
                      <li key={p} className="flex items-center">
                        {p}
                        {i < m.prior.length - 1 && (
                          <span className="ml-3 inline-block h-1 w-1 rounded-full bg-ink-900/20" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
