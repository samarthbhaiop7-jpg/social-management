import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TrendPost AI — AI Social Media Publishing & Trend Discovery SaaS',
  description:
    'Discover real-time trends, create AI-powered scripts and visuals, and publish to Instagram, X, LinkedIn, YouTube, TikTok, and Pinterest from one unified dashboard.',
  keywords: [
    'AI social media scheduler',
    'trend discovery',
    'multi-account publisher',
    'content creator SaaS',
    'Instagram automation',
    'TikTok publisher',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-screen bg-[#090D16] text-slate-100 antialiased selection:bg-violet-600 selection:text-white">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
