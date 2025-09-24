import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TLGT MCC 7.0 - Master Control Center',
  description: 'TLGT Digital Master Control Center 7.0 - Ultimate Visionary Platform',
  keywords: ['TLGT', 'MCC', 'Master Control Center', 'Digital Operations'],
  authors: [{ name: 'TLGT Digital' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'noindex, nofollow',
  themeColor: '#00010D',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg-space text-text antialiased">
        {children}
      </body>
    </html>
  );
}