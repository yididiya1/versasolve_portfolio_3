type LogoProps = {
  className?: string;
  variant?: 'dark' | 'light';
};

export default function Logo({ className = '', variant = 'dark' }: LogoProps) {
  const text = variant === 'dark' ? 'text-ink-900' : 'text-cream-50';
  const mark = variant === 'dark' ? 'text-gold-600' : 'text-gold-400';

  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="Meridian CFO Partners — home"
    >
      <svg
        viewBox="0 0 32 32"
        className={`h-7 w-7 ${mark}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 26V6l12 14L28 6v20"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className={`font-serif text-lg tracking-tight ${text}`}>
        Meridian
        <span className="ml-1 text-xs font-sans uppercase tracking-[0.18em] align-middle text-ink-500">
          CFO
        </span>
      </span>
    </a>
  );
}
