import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { ReactNode } from 'react';
import { siteMetadata } from 'src/configs/siteMetadata';
import 'src/styles/globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' });
const mono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-jetbrains-mono',
});
type Props = Readonly<{ children: ReactNode }>;

const { title, description, url, siteName, keywords, icons, twitterHandle, gtmId } = siteMetadata;
// the home page's; /legacy and /work pages set their own
const image = siteMetadata.portfolioImage;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords,
  applicationName: siteName,
  authors: [{ name: 'Peter Present', url }],
  alternates: { canonical: url, types: { 'text/markdown': '/llms.txt' } },
  // let search results show the whole description and the large social image
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  icons,
  openGraph: {
    type: 'website',
    url,
    siteName,
    title,
    description,
    locale: 'en_US',
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    site: twitterHandle,
    creator: twitterHandle,
    title,
    description,
    images: [image],
  },
};

export const viewport: Viewport = { themeColor: '#faf6ef', colorScheme: 'light' };

const gtmSnippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {children}
        <Script id="gtm" strategy="afterInteractive">
          {gtmSnippet}
        </Script>
      </body>
    </html>
  );
}
