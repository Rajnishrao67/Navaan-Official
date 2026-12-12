import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy/60">
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" aria-label="Navaan home">
              <Logo size={38} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-mist">
              Founder-focused growth, brand, and 360° marketing firm —
              structured as one integrated system for businesses worldwide.
            </p>
            <UsaBadge compact />
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-mist transition-colors duration-200 hover:text-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-mist transition-colors duration-200 hover:text-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ivory">
              Direct Desk
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-ivory transition-colors hover:text-cyan"
              >
                <Phone className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-3 text-ivory transition-colors hover:text-cyan"
              >
                <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-cyan transition-colors hover:text-ivory"
              >
                Book a discovery call
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[10px] border border-line bg-ink/70 p-4">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-cyan">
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
            <span className="font-medium text-ivory/90">
              {siteConfig.usRegistration.footerLine}
            </span>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            {siteConfig.legalLinks.map((legal) => (
              <li key={legal.href}>
                <Link
                  href={legal.href}
                  className="text-mist transition-colors duration-200 hover:text-ivory"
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
