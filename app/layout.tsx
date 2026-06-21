import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { artist, musicGroupJsonLd, siteUrl } from "@/lib/metadata";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${artist.name} | ${artist.tagline}`,
    template: `%s | ${artist.name}`,
  },
  description: artist.description,
  keywords: [
    "JΞKR",
    "JEKR",
    "DJ",
    "dubstep",
    "drum and bass",
    "drum & bass",
    "future bass",
    "Seoul",
    "French DJ",
    "bass music",
  ],
  authors: [{ name: artist.name }],
  creator: artist.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: artist.name,
    title: `${artist.name} | ${artist.tagline}`,
    description: artist.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${artist.name} - ${artist.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${artist.name} | ${artist.tagline}`,
    description: artist.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(musicGroupJsonLd()),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
