import type { Metadata } from "next";
import { BlogCatalog } from "@/components/blog/BlogCatalog";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/StructuredData";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { getAllBlogPosts } from "@/sanity/lib/client";

export const metadata: Metadata = buildPageMetadata({
  title: "Journal & Insights",
  description:
    "Executive perspectives from WestMount Solutions on founder personal branding, integrated growth architecture, performance marketing, and high-trust web systems.",
  path: "/blog",
});

export default async function BlogPage() {
  const { posts, source } = await getAllBlogPosts();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "WestMount Solutions Journal",
          url: `${siteConfig.siteUrl}/blog`,
          publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
        }}
      />
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(50% 55% at 78% 40%, rgba(43, 125, 240, 0.28), transparent 70%), linear-gradient(160deg, #070D26 0%, #0A1333 55%, #0C1A4A 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-fine-grid pointer-events-none absolute inset-0 -z-10 opacity-45"
          style={{
            WebkitMaskImage:
              "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
            maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          }}
        />

        <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <UsaBadge />
            {source === "starter" && (
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-xs font-medium text-cyan">
                Sanity CMS Ready · Starter Editorial Edition
              </span>
            )}
          </div>
          <SectionHeading
            as="h1"
            eyebrow="WestMount Solutions Journal"
            title="Sharp thinking on brand, demand, and founder growth."
            description="Playbooks and executive briefs from WestMount Solutions leadership — powered by Sanity CMS and structured for founders scaling internationally."
          />
        </div>
      </section>

      <section className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-28 sm:pb-36">
        <FloatingIcons icons={["pen", "spark"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <BlogCatalog posts={posts} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
