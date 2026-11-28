import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { resolveMetadataBase } from '../lib/siteMetadata';

const metadataBase = resolveMetadataBase();

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: 'AuctionCraze | Live Multiplayer IPL Cricket Auction',
  description:
    'Create a room, claim an IPL franchise, invite friends, and battle in a live server-authoritative multiplayer cricket auction.',
  openGraph: {
    title: 'AuctionCraze | Live Multiplayer IPL Cricket Auction',
    description:
      'Create a room, claim an IPL franchise, invite friends, and battle in a live server-authoritative multiplayer cricket auction.',
    siteName: 'AuctionCraze',
    type: 'website',
    ...(metadataBase ? { url: '/' } : {})
  },
  twitter: {
    card: 'summary',
    title: 'AuctionCraze | Live Multiplayer IPL Cricket Auction',
    description:
      'Create a room, claim an IPL franchise, invite friends, and battle in a live server-authoritative multiplayer cricket auction.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen stadium-backdrop font-sans text-stadium-text antialiased selection:bg-gold-500/30 selection:text-gold-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
