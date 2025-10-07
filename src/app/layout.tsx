import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'E-Waste Collection',
  description: 'Electronic waste collection service',
  manifest: '/manifest.json',
  themeColor: '#10b981',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}