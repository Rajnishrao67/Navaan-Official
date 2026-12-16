import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { buildPageMetadata } from "@/lib/seo";
import {
  getAllBlogPosts,
  getAllBlogSlugs,
  getBlogPostBySlug,
} from "@/sanity/lib/client";
import { urlForSanityRef } from "@/sanity/lib/image";

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return buildPageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    authors: post.author?.name ? [post.author.name] : undefined,
  });
}

function formatFullDate(dateString: string): string {
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ post }, { posts }] = await Promise.all([
    getBlogPostBySlug(slug),
    getAllBlogPosts(),
  ]);

  if (!post) notFound();

  const coverUrl = urlForSanityRef(post.mainImage?.assetRef, 1400);
  const authorAvatarUrl =
    urlForSanityRef(post.author?.imageRef, 200) ?? post.author?.localPhoto;

  const relatedPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <BlogPostingJsonLd post={post} imageUrl={coverUrl} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-16 sm:pb-32 sm:pt-24">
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
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mist transition-colors hover:text-ivory"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              All Journal Essays
            </Link>
            <UsaBadge compact />
          </div>

          <div className="max-w-4xl">
            <ScrollReveal immediate delay={0} y={16}>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                {post.categories?.map((cat) => (
                  <span
                    key={cat.slug}
                    className="rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan"
                  >
                    {cat.title}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 text-xs text-mist">
                  <Calendar className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  {formatFullDate(post.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-mist">
                  <Clock className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  {post.readTime} min read
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.08} y={24}>
              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
            </ScrollReveal>
            <ScrollReveal immediate delay={0.16} y={20}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
                {post.excerpt}
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.24} y={16}>
              <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              {authorAvatarUrl && (
                <div className="relative h-12 w-12 overflow-hidden rounded-[12px] border border-white/20">
                  <Image
                    src={authorAvatarUrl}
                    alt={post.author.name}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div>
                <div className="font-display text-base font-semibold text-ivory">
                  {post.author?.name ?? "WestMount Solutions Editorial"}
                </div>
                <div className="text-xs text-mist">
                  {post.author?.role ?? "Growth & Brand Practice"}
                </div>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Article Body (Light stacked section) */}
      <article className="section-stacked section-light bg-paper py-20 pb-28 text-deep sm:py-24 sm:pb-32">
        <FloatingIcons icons={["compass", "spark"]} light />
        <div className="relative z-10 mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
          <div className="mx-auto max-w-3xl">
            {coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={coverUrl}
                alt={post.mainImage?.alt ?? post.title}
                className="mb-10 aspect-[16/9] w-full rounded-[14px] border border-deep/10 object-cover"
              />
            )}

            <PortableTextRenderer blocks={post.body} />

            {relatedPosts.length > 0 && (
              <div className="mt-16 border-t border-deep/15 pt-12">
                <h2 className="font-display text-2xl font-semibold text-deep">
                  Continue reading
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel._id}
                      href={`/blog/${rel.slug}`}
                      className="glass-card group p-6"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-royal">
                        {rel.categories?.[0]?.title ?? "Insights"}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold text-deep group-hover:text-royal">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-xs text-body2">
                        {rel.readTime} min read · {formatFullDate(rel.publishedAt)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
