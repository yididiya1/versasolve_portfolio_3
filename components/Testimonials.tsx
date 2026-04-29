import Avatar from './Avatar';

const TESTIMONIALS = [
  {
    quote:
      'Before Meridian, I was making seven-figure decisions on a gut feeling. Within 60 days, Eleanor had built the financial visibility we needed to confidently raise our Series B. They did not just give us numbers — they gave us a strategic operating system, and they sat in every board meeting like a partner, not a consultant.',
    name: 'Caroline Webb',
    title: 'CEO',
    company: 'Aperture',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=faces&auto=format&q=80',
  },
  {
    quote:
      'We had healthy revenue and a quietly broken business — gross margins were eroding and nobody on my team could tell me why. Priya rebuilt the unit economics inside of a quarter, repriced our two largest SKUs, and walked us through the trade-offs without ever making it feel like a finance lecture. We went from cash-poor to operating with real headroom.',
    name: 'Daniel Yoon',
    title: 'Founder & CEO',
    company: 'Rowan',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=faces&auto=format&q=80',
  },
];

export default function Testimonials() {
  return (
    <section className="section bg-cream-100">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">Testimonials</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tightest text-ink-900 text-balance">
            What founders{' '}
            <span className="italic font-light text-ink-700">actually say.</span>
          </h2>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col bg-cream-50 border border-ink-900/10 p-8 sm:p-10 lg:p-12"
            >
              <svg
                viewBox="0 0 32 24"
                className="h-7 w-9 text-gold-500"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M0 24V14C0 7 4 2 12 0v4C8 5 6 8 6 12h6v12H0zM18 24V14c0-7 4-12 12-14v4c-4 1-6 4-6 8h6v12H18z" />
              </svg>
              <blockquote className="mt-6 font-serif text-xl sm:text-2xl leading-snug text-ink-900 tracking-tight text-balance">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 pt-8 border-t border-ink-900/10 flex items-center gap-4">
                <div className="h-14 w-14 flex-none overflow-hidden rounded-full">
                  <Avatar
                    name={t.name}
                    src={t.photo}
                    sizes="56px"
                    aspectClass="aspect-square"
                  />
                </div>
                <div>
                  <div className="font-medium text-ink-900">{t.name}</div>
                  <div className="text-sm text-ink-500">
                    {t.title}, {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
