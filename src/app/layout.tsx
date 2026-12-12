import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Manrope,
} from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { siteConfig } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "NAVAAN | Built to Scale. Designed to Execute.",
    template: "%s | NAVAAN",
  },
  description: siteConfig.description,
  keywords: [
    "Navaan",
    "growth firm",
    "founder branding",
    "personal branding",
    "performance marketing",
    "brand design",
    "enterprise branding",
    "website creation",
    "email marketing",
    "U.S. registered marketing consultancy",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "NAVAAN",
    title: "NAVAAN | Built to Scale. Designed to Execute.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "NAVAAN | Built to Scale. Designed to Execute.",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${ibmMono.variable} dark`}
    >
      <body className="min-h-screen bg-ink font-sans text-mist antialiased selection:bg-gold/30 selection:text-ivory">
        <OrganizationJsonLd />
        <ScrollProgressBar />
        <CustomCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[2px] focus:border focus:border-gold-light focus:bg-midnight focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-ivory"
        >
          Skip to main content
        </a>

        <AnnouncementBar />
        <Navbar />
        <SmoothScrollProvider>
          <main id="main-content" className="min-h-[calc(100vh-140px)]">
            {children}
          </main>
        </SmoothScrollProvider>
        <Footer />
      </body>
    </html>
  );
}
