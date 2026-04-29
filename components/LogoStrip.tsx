const LOGOS = [
  'Northvale',
  'Linden & Co.',
  'Harborline',
  'Aperture',
  'Quill Labs',
  'Westmark',
  'Rowan',
];

export default function LogoStrip() {
  return (
    <section
      aria-label="Selected clients"
      className="rule-top border-b border-ink-900/10 py-12 sm:py-14"
    >
      <div className="container-x">
        <p className="text-center text-xs uppercase tracking-[0.18em] text-ink-500">
          Finance leadership for companies like
        </p>
        <ul
          role="list"
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-6 gap-y-6 items-center justify-items-center"
        >
          {LOGOS.map((name) => (
            <li
              key={name}
              className="font-serif text-lg sm:text-xl text-ink-700/85 tracking-tight"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
