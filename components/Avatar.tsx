'use client';

import Image from 'next/image';
import { useState } from 'react';

type AvatarProps = {
  name: string;
  src?: string;
  className?: string;
  sizes?: string;
  aspectClass?: string;
};

const palette = [
  { bg: '#1F2A3A', fg: '#EBE3D2' },
  { bg: '#2C2218', fg: '#E8D9B8' },
  { bg: '#1B2A24', fg: '#D9E0CF' },
  { bg: '#2A1E22', fg: '#E6D5CC' },
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export default function Avatar({
  name,
  src,
  className = '',
  sizes,
  aspectClass = 'aspect-[4/5]',
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const c = palette[hash(name) % palette.length];

  if (src && !failed) {
    return (
      <div
        className={`relative ${aspectClass} w-full overflow-hidden bg-cream-200 ${className}`}
      >
        <Image
          src={src}
          alt={`Portrait of ${name}`}
          fill
          sizes={sizes ?? '(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw'}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden ${className}`}
      style={{ backgroundColor: c.bg }}
      role="img"
      aria-label={`Portrait placeholder for ${name}`}
    >
      <svg
        viewBox="0 0 200 250"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`g-${initials}`} cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor={c.fg} stopOpacity="0.18" />
            <stop offset="100%" stopColor={c.bg} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="250" fill={`url(#g-${initials})`} />
        <circle cx="100" cy="100" r="34" fill={c.fg} fillOpacity="0.12" />
        <path
          d="M40 250 C40 190, 70 158, 100 158 C130 158, 160 190, 160 250 Z"
          fill={c.fg}
          fillOpacity="0.12"
        />
      </svg>
      <div className="relative z-10 flex h-full w-full items-end p-5">
        <span
          className="font-serif text-3xl tracking-tight"
          style={{ color: c.fg }}
        >
          {initials}
        </span>
      </div>
    </div>
  );
}
