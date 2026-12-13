import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/data";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const display = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const title = "Anurodh Kumar | Python Full Stack Developer";
const description =
  "Anurodh Kumar is a Python Full Stack Developer at Kalpna Traders, based in Delhi. He builds ERP, CRM and web platforms with Next.js, Django and PostgreSQL, including Old Car Bazar, GBET Online and an OTT platform.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  keywords: [
    "Anurodh Kumar",
    "Python Full Stack Developer",
    "Django Developer",
    "Next.js Developer",
    "Django",
    "Next.js",
    "PostgreSQL",
  ],
  authors: [{ name: "Anurodh Kumar", url: siteConfig.url }],
  creator: "Anurodh Kumar",
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteConfig.url,
    siteName: "Anurodh Kumar",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@Anurodh9550",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e6",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anurodh Kumar",
  jobTitle: "Python Full Stack Developer",
  worksFor: { "@type": "Organization", name: "Kalpna Traders" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
  knowsAbout: ["Python", "Django", "Django REST Framework", "Next.js", "React", "PostgreSQL", "ERP", "CRM"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
