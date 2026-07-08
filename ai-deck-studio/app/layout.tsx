import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { APP_NAME } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s — ${APP_NAME}`,
  },
  description:
    'Generate stunning AI tool carousel decks for TikTok and Instagram. Create, preview, and export 1080×1920 slide images in seconds.',
  keywords: ['AI tools', 'carousel', 'TikTok', 'Instagram', 'slides', 'content creation'],
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: APP_NAME,
    description: 'Generate stunning AI tool carousel decks for social media.',
    siteName: APP_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_NAME,
    description: 'Generate stunning AI tool carousel decks for social media.',
  },
};

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full dark`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
