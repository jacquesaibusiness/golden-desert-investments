import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { organizationSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Investment Consultant in Dubai | Golden Desert Investment Consultant',
    template: '%s | Golden Desert',
  },
  description:
    'Golden Desert Investment Consultant is a Dubai investment advisory firm. We find, check and structure real estate and private investments in the UAE, with our own brokerage and construction companies.',
  openGraph: {
    type: 'website',
    siteName: 'Golden Desert Investment Consultant',
    locale: 'en_AE',
    url: SITE_URL,
    images: [{ url: '/photos/dubai-marina-aerial.jpg', alt: 'Dubai Marina from above' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/gd-logo-1.jpg', apple: '/gd-logo-1.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300..600;1,8..60,300..500&family=Public+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#F6F2EA" />
        <JsonLd data={organizationSchema()} />
      </head>
      <body className="bg-paper text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
