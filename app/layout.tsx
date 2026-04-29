import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  axes: ['opsz'],
});

export const metadata: Metadata = {
  title: 'Meridian CFO Partners — Senior Financial Leadership for Growing Companies',
  description:
    'Fractional CFO services for founder-led companies between $2M and $20M in revenue. Senior expertise, embedded leadership, outcome-focused engagements.',
  metadataBase: new URL('https://meridiancfo.com'),
  openGraph: {
    title: 'Meridian CFO Partners',
    description:
      'Senior financial leadership, without the senior salary. Embedded fractional CFOs for founder-led companies.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
