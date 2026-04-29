import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-cream-50 border-t border-ink-900/10">
      <div className="container-x py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm text-ink-600 leading-relaxed">
              Senior financial leadership for founder-led companies between
              $2M and $20M in revenue. Embedded, outcome-focused, boutique by
              design.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                aria-label="Meridian CFO Partners on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ink-900/15 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 01-.02-5zM3 8.98h4v12H3v-12zM9 8.98h3.84v1.64h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.2v6.26h-4v-5.55c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.93v5.64H9v-12z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterCol
              heading="Firm"
              links={[
                { label: 'Services', href: '#services' },
                { label: 'How We Work', href: '#process' },
                { label: 'Team', href: '#team' },
                { label: 'Insights', href: '#' },
              ]}
            />
            <FooterCol
              heading="Contact"
              links={[
                { label: 'Book a Call', href: '#cta' },
                { label: 'hello@meridiancfo.com', href: 'mailto:hello@meridiancfo.com' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com' },
              ]}
            />
            <FooterCol
              heading="Offices"
              links={[
                { label: 'New York', href: '#' },
                { label: 'San Francisco', href: '#' },
                { label: 'London', href: '#' },
              ]}
            />
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-ink-900/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-ink-500">
            © {year} Meridian CFO Partners. All rights reserved.
          </p>
          <ul className="flex items-center gap-6 text-sm text-ink-500">
            <li>
              <a href="#" className="hover:text-ink-900 transition-colors">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-ink-900 transition-colors">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.18em] text-ink-500">
        {heading}
      </h3>
      <ul role="list" className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-ink-700 hover:text-ink-900 transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
