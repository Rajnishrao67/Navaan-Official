"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Building2,
  Mail,
  MessageSquare,
  Monitor,
  PenTool,
  TrendingUp,
  User,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const serviceIcons = {
  "personal-branding": User,
  "social-media-management": MessageSquare,
  "performance-marketing": TrendingUp,
  "brand-design-creative-strategy": PenTool,
  "enterprise-branding": Building2,
  "website-creation-management": Monitor,
  "email-marketing": Mail,
} as const;

export function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-service-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-stacked bg-navy py-20 pb-28 text-ivory sm:py-28 sm:pb-36"
    >
      <FloatingIcons icons={["trend", "pen"]} />

      <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="mb-14 max-w-[660px]" data-service-reveal>
          <h2 className="font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ivory">
            Services built for founders who want to scale.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Seven integrated services, delivered as one system instead of
            separate vendor relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon =
              serviceIcons[service.slug as keyof typeof serviceIcons] ?? User;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                data-service-reveal
                className="glass-card group flex flex-col justify-between p-7"
              >
                <div>
                  <div className="mb-5 grid h-[52px] w-[52px] place-items-center rounded-[12px] bg-brand-gradient text-white shadow-[0_6px_14px_-6px_rgba(26,63,209,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.04]">
                    <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ivory">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mist">
                    {service.tagline}.
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}

          {/* 8th Royal Blue CTA Card */}
          <div
            data-service-reveal
            className="glass-card flex flex-col justify-between border-transparent bg-brand-gradient p-7"
          >
            <div>
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-white">
                Not sure where to start?
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                Tell us your goals on a 30-minute call and get a candid view of
                priorities.
              </p>
            </div>
            <div className="mt-6">
              <MagneticButton
                href={siteConfig.calendlyUrl}
                external
                variant="ghost"
                size="sm"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                Book a call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
