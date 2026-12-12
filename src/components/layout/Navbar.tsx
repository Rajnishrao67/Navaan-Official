"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] items-center justify-between">
        <Link
          href="/"
          aria-label="Navaan home"
          className="rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <Logo size={38} />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 text-[15px] text-mist lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 transition-colors duration-200 ${
                  isActive ? "text-ivory" : "text-mist hover:text-ivory"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-[2px] bg-brand-gradient"
                  />
                )}
              </Link>
            );
          })}
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[10px] bg-brand-gradient px-[18px] py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_28px_-8px_rgba(43,125,240,0.7)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(60,203,240,0.6)]"
          >
            Book a discovery call
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-ivory lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-[#050A1C]/97 px-6 pb-6 pt-2 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-line py-4 text-[17px] transition-colors ${
                    isActive ? "font-semibold text-cyan" : "text-mist hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-[10px] bg-brand-gradient px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_28px_-8px_rgba(43,125,240,0.7)]"
            >
              Book a discovery call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
