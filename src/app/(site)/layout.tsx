import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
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
    </>
  );
}
