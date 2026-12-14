import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { siteConfig } from "@/data/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050A1C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: "WestMount Solutions",
  title: {
    default: "WestMount Solutions | Built to Scale. Designed to Execute.",
    template: "%s | WestMount Solutions",
  },
  description: siteConfig.description,
  keywords: [
    "WestMount Solutions",
    "growth firm",
    "founder branding",
    "personal branding",
    "social media management",
    "performance marketing",
    "brand design",
    "enterprise branding",
    "website creation",
    "email marketing",
    "U.S. registered marketing consultancy",
  ],
  authors: [{ name: "WestMount Solutions", url: siteConfig.siteUrl }],
  creator: "WestMount Solutions",
  publisher: "WestMount Solutions",
  category: "Marketing & Growth Consultancy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "WestMount Solutions",
    title: "WestMount Solutions | Built to Scale. Designed to Execute.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "WestMount Solutions | Built to Scale. Designed to Execute.",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "eTK7CrUvG_jthQNS39Ar31RJafThDCl_Fs6AKzP_tsc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} dark`}>
      <body className="min-h-screen bg-ink font-sans text-ivory antialiased">
        <OrganizationJsonLd />
        <ScrollProgressBar />
        <CustomCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[10px] focus:border focus:border-cyan focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>

        <Navbar />
        <SmoothScrollProvider>
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
        </SmoothScrollProvider>
        <Footer />
      </body>
    </html>
  );
}
