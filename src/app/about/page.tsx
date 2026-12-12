import type { Metadata } from "next";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { ConnectForm } from "@/components/ui/ConnectForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Navaan, a U.S.-registered growth, brand, and marketing firm led by Kunal Garg and Kartik Sagar.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-line bg-ink py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(55% 60% at 80% 30%, rgba(43, 125, 240, 0.24), transparent 70%), radial-gradient(40% 40% at 10% 0%, rgba(60, 203, 240, 0.14), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 -z-10 opacity-40"
          style={{
            WebkitMaskImage:
              "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
            maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          }}
        />

        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <UsaBadge className="mb-7" />
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-7xl">
            About Navaan
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg lg:text-xl">
            A U.S.-registered growth, brand, and marketing consultancy built for
            founders who demand institutional craft, operational clarity, and
            compounding commercial results.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-b border-line bg-navy/45 py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Story"
                title="Built around execution, not agency theatre."
              />
            </div>

            <div className="space-y-6 text-base leading-relaxed text-mist sm:text-lg lg:col-span-7">
              <p>
                Navaan was founded on a straightforward observation: ambitious
                companies rarely stall from a lack of ideas — they stall when
                brand positioning, digital architecture, and performance growth
                are scattered across disconnected vendors with competing
                priorities.
              </p>
              <p>
                We built Navaan as one integrated growth firm. From founder
                personal branding and enterprise design systems to
                high-converting web platforms, performance campaigns, and
                lifecycle email engines, every discipline operates under a
                single strategic standard and unified delivery cadence.
              </p>
              <p>
                Registered in the United States ({siteConfig.usRegistration.entityName},{" "}
                {siteConfig.usRegistration.state}) and serving clients across
                global markets, we partner directly with founders and executive
                teams to turn brand credibility into durable pipeline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-b border-line bg-ink py-20 sm:py-28 lg:py-32">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <SectionHeading
            eyebrow="Leadership"
            title="Hands-on partners, accountable for every mandate."
            description="Navaan is led directly by its founding leadership team — combining strategic governance with rigorous day-to-day operational fulfilment."
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="group rounded-[10px] border border-line bg-navy/55 p-7 backdrop-blur-md transition-colors duration-300 hover:border-cyan/50 sm:p-9"
              >
                {/* Portrait Frame (grayscale-to-colour hover) */}
                <div className="relative mb-7 aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-line bg-ink">
                  {member.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photoUrl}
                      alt={`${member.name}, ${member.role}`}
                      className="h-full w-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 35%, rgba(43, 125, 240, 0.25), rgba(10, 19, 51, 0.9) 65%, #050A1C 100%)",
                      }}
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-[16px] border border-cyan/40 bg-ink/80">
                        <span className="font-display text-3xl font-semibold tracking-wider text-cyan">
                          {member.initials}
                        </span>
                      </div>
                      <span className="mt-4 text-[11px] font-medium uppercase tracking-wider text-mist/85">
                        TODO: Executive Portrait Placeholder
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-b border-line pb-4">
                  <h3 className="font-display text-3xl font-semibold text-ivory">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan">
                    {member.role}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-mist sm:text-base">
                  {member.bio}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {member.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-ivory/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsCarousel />

      {/* Let's Connect on About */}
      <section className="border-b border-line bg-ink py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Let's Connect"
                title="Partner with our leadership desk."
                description="Whether you are repositioning an established brand or building a full-funnel growth engine from the ground up, send us a brief or book directly on Calendly."
              />
            </div>
            <div className="lg:col-span-7">
              <ConnectForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
