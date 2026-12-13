import { BlogPost } from "@/data/blogFallback";
import { FaqItem } from "@/data/faq";
import { ServiceItem } from "@/data/services";
import { siteConfig } from "@/data/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          item: `${siteConfig.siteUrl}${item.path}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: ServiceItem }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: `${service.tagline}. ${service.summary}`,
        serviceType: service.title,
        url: `${siteConfig.siteUrl}/services/${service.slug}`,
        provider: {
          "@id": `${siteConfig.siteUrl}/#organization`,
        },
        areaServed: "Worldwide",
      }}
    />
  );
}

export function BlogPostingJsonLd({
  post,
  imageUrl,
}: {
  post: BlogPost;
  imageUrl?: string | null;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteConfig.siteUrl}/blog/${post.slug}`,
        },
        image: imageUrl ?? `${siteConfig.siteUrl}/opengraph-image`,
        author: {
          "@type": "Person",
          name: post.author?.name ?? "WestMount Solutions Editorial",
          jobTitle: post.author?.role ?? "Leadership",
        },
        publisher: {
          "@id": `${siteConfig.siteUrl}/#organization`,
        },
      }}
    />
  );
}
