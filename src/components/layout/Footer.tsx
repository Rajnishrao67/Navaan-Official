import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="section-stacked bg-ink pb-9 pt-20">
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <ScrollReveal delay={0}>
          <div className="grid grid-cols-1 gap-10 border-b border-line pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="WestMount Solutions home"
              className="inline-block"
            >
              <Logo size={36} />
            </Link>
            <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-mist">
              A founder-focused growth firm. Built to scale. Designed to
              execute.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WestMount Solutions on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-mist transition-all duration-300 hover:border-cyan/50 hover:bg-white/[0.08] hover:text-cyan"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WestMount Solutions on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-mist transition-all duration-300 hover:border-cyan/50 hover:bg-white/[0.08] hover:text-cyan"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-mist/75">
              {siteConfig.usRegistration.entityName}
              <br />
              {siteConfig.usRegistration.address}
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-semibold text-ivory">
              Explore
            </h4>
            <div className="flex flex-col">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin"
                className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
              >
                Admin Portal
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-semibold text-ivory">
              Contact
            </h4>
            <div className="flex flex-col">
              <a
                href={siteConfig.phoneHref}
                className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
              >
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.emailHref}
                className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
              >
                Instagram
              </a>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[15px] text-cyan transition-colors duration-300 hover:text-ivory"
              >
                Book a discovery call
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-semibold text-ivory">
              Legal
            </h4>
            <div className="flex flex-col">
              {siteConfig.legalLinks.map((legal) => (
                <Link
                  key={legal.href}
                  href={legal.href}
                  className="py-1 text-[15px] text-mist transition-colors duration-300 hover:text-cyan"
                >
                  {legal.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-sm text-mist">
          <span>© 2026 WestMount Solutions. All rights reserved.</span>
          <span>{siteConfig.usRegistration.footerLine}</span>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
