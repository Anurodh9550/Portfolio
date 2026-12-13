import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import ScrollProgress from "@/components/scroll-progress";
import GradientBg from "@/components/gradient-bg";
import LoadingScreen from "@/components/loading-screen";
import BackToTop from "@/components/back-to-top";
import MouseGlow from "@/components/mouse-glow";
import CommandPalette from "@/components/command-palette";
import { siteConfig } from "@/lib/data";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const title = "Anurodh Kumar | Python Developer, Full Stack Developer & AI Engineer";
const description =
  "Anurodh Kumar is a Python developer, full stack engineer and AI consultant building scalable web applications, automation systems and intelligent digital products with Django, Next.js and cloud technologies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  keywords: [
    "Anurodh Kumar",
    "Python Full Stack Developer",
    "AI Agent Developer",
    "AI Assistant Developer",
    "Django Developer",
    "Next.js Developer",
    "Technology Consultant",
    "Django",
    "Next.js",
    "AI Engineer",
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
  themeColor: "#050910",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anurodh Kumar",
  jobTitle: [
    "Python Developer",
    "Full Stack Developer",
    "AI Engineer",
    "Technology Consultant",
  ],
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
  knowsAbout: [
    "Django",
    "Next.js",
    "PostgreSQL",
    "AI Agents",
    "LangChain",
    "OpenAI",
    "Cloud Deployment",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <GradientBg />
          <MouseGlow />
          <ScrollProgress />
          <LoadingScreen />
          <CommandPalette />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
