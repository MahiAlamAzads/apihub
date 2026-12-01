import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { AppShell } from '../components/AppShell';
import '../index.css';

export const metadata: Metadata = {
  title: 'APIHub — Free Mock APIs for Frontend Developers',
  description: 'Free Mock REST APIs & Microservice Playgrounds for Frontend Developers.',
};

const colorSchemeInitScript = `
try {
  var s = localStorage.getItem('color-scheme');
  if (s === 'light' || s === 'dark') {
    var m = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute('content', s);
  }
} catch (e) {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>
        <Script id="color-scheme-init" strategy="beforeInteractive">
          {colorSchemeInitScript}
        </Script>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
