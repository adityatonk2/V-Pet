import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oreo 🐹 — Your Virtual Hamster Companion',
  description: 'A cute AI-powered virtual hamster companion, made with love for Vani.',
  openGraph: {
    title: 'Oreo 🐹',
    description: 'Your tiny virtual  companion',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fdf4f8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="page-bg min-h-dvh antialiased">
        {children}
      </body>
    </html>
  );
}
