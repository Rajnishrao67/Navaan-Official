import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-midnight">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" aria-label="Navaan Home">
              <Logo size={38} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-mist">
              Founder-focused growth, brand, and marketing firm — engineered as
              one integrated system for ambitious businesses worldwide.
            </p>
            <UsaBadge compact />
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-mist transition-colors duration-300 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Growth Pillars
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-mist transition-colors duration-300 hover:text-ivory"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Direct Desk
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-ivory transition-colors hover:text-gold-light"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-3 text-ivory transition-colors hover:text-gold-light"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-ivory"
              >
                Schedule 30-Min Discovery
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border border-line bg-ink/60 p-4 rounded-[2px]">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-light">
                {siteConfig.usRegistration.footerLine}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-mist">
                Entity: {siteConfig.usRegistration.entityName}
                <br />
                State: {siteConfig.usRegistration.state}
                <br />
                Address: {siteConfig.usRegistration.address}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-mist">
            <span>© 2026 Navaan. All rights reserved.</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80">
              {siteConfig.usRegistration.footerLine}
            </span>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            {siteConfig.legalLinks.map((legal) => (
              <li key={legal.href}>
                <Link
                  href={legal.href}
                  className="text-mist transition-colors duration-300 hover:text-ivory"
                >
                  {legal.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
