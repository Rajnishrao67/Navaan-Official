"use client";

import { Lock, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-transparent pt-3">
      <div
        className={`relative mx-auto flex h-[60px] lg:h-[64px] w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] items-center justify-between rounded-[16px] border border-white/[0.14] pl-[18px] pr-3 backdrop-blur-[22px] backdrop-saturate-[160%] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_50px_-20px_rgba(0,0,0,0.6)] ${
          scrolled ? "bg-[#0A1333]/[0.86]" : "bg-[#0A1333]/[0.55]"
        }`}
      >
        <Link
          href="/"
          aria-label="Navaan home"
          className="rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <Logo size={36} />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-[15px] text-mist lg:flex"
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
                className={`rounded-[10px] px-3.5 py-[9px] transition-all duration-300 ${
                  isActive
                    ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                    : "text-mist hover:bg-white/[0.09] hover:text-white"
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
            className="ml-2 inline-flex items-center justify-center rounded-[12px] bg-brand-gradient px-[18px] py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-8px_rgba(26,63,209,0.6)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(26,63,209,0.75)]"
          >
            Book a discovery call
          </a>

          {/* Admin Login Trigger with Hover Tooltip */}
          <div className="group relative ml-1.5">
            <Link
              href="/admin"
              aria-label="Login to admin"
              title="Login to admin"
              className={`flex h-10 w-10 items-center justify-center rounded-[10px] border transition-all duration-300 ${
                pathname === "/admin"
                  ? "border-cyan/55 bg-white/15 text-cyan"
                  : "border-white/[0.14] bg-white/[0.04] text-mist hover:border-cyan/50 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
            </Link>
            <span
              role="tooltip"
              className="pointer-events-none absolute right-0 top-[calc(100%+10px)] whitespace-nowrap rounded-[8px] border border-white/[0.16] bg-[#050A1C]/95 px-3 py-1.5 text-xs font-medium text-ivory opacity-0 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 -translate-y-1"
            >
              Login to admin
            </span>
          </div>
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

        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-[16px] border border-white/[0.16] bg-[#050A1C]/[0.98] px-5 pb-5 pt-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.88)] backdrop-blur-2xl lg:hidden"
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
                    className={`border-b border-line px-1 py-4 text-[17px] transition-colors ${
                      isActive
                        ? "font-semibold text-white"
                        : "text-mist hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 border-b border-line px-1 py-4 text-[16px] text-mist transition-colors hover:text-white"
              >
                <Lock className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>Login to admin</span>
              </Link>

              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-[12px] bg-brand-gradient px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_6px_18px_-8px_rgba(26,63,209,0.6)]"
              >
                Book a discovery call
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
