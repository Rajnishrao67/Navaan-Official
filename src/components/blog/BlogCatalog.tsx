"use client";

import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BlogPost } from "@/data/blogFallback";
import { urlForSanityRef } from "@/sanity/lib/image";

function formatDate(dateString: string): string {
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function BlogCatalog({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      for (const cat of post.categories ?? []) {
        if (cat.slug && cat.title) {
          map.set(cat.slug, cat.title);
        }
      }
    }
    return Array.from(map.entries()).map(([slug, title]) => ({ slug, title }));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "all") return posts;
    return posts.filter((post) =>
      post.categories?.some((c) => c.slug === selectedCategory)
    );
  }, [posts, selectedCategory]);

  const featuredPost =
    filteredPosts.find((p) => p.featured) ?? filteredPosts[0];
  const restPosts = filteredPosts.filter((p) => p._id !== featuredPost?._id);

  return (
    <div className="space-y-12">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
            selectedCategory === "all"
              ? "bg-brand-gradient text-white shadow-[0_6px_18px_-6px_rgba(26,63,209,0.5)]"
              : "border border-deep/15 bg-white/75 text-body2 hover:border-royal/40 hover:text-deep"
          }`}
        >
          All Insights
        </button>
        {categories.map((cat) => {
          const active = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                active
                  ? "bg-brand-gradient text-white shadow-[0_6px_18px_-6px_rgba(26,63,209,0.5)]"
                  : "border border-deep/15 bg-white/75 text-body2 hover:border-royal/40 hover:text-deep"
              }`}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      {/* Featured Lead Article */}
      {featuredPost && (
        <ScrollReveal delay={0}>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="glass-card group grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
          >
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Featured Essay
              </span>
              {featuredPost.categories?.[0] && (
                <span className="text-xs font-semibold uppercase tracking-wider text-royal">
                  {featuredPost.categories[0].title}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-body2">
                <Clock className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                {featuredPost.readTime} min read
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-deep transition-colors group-hover:text-royal sm:text-4xl">
              {featuredPost.title}
            </h2>
            <p className="text-base leading-relaxed text-body2">
              {featuredPost.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-deep/10 pt-5">
              <div className="flex items-center gap-3">
                {featuredPost.author?.localPhoto && (
                  <div className="relative h-10 w-10 overflow-hidden rounded-[10px] border border-deep/15">
                    <Image
                      src={featuredPost.author.localPhoto}
                      alt={featuredPost.author.name}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div>
                  <div className="text-sm font-semibold text-deep">
                    {featuredPost.author?.name ?? "WestMount Solutions Editorial"}
                  </div>
                  <div className="text-xs text-body2">
                    {formatDate(featuredPost.publishedAt)}
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-royal">
                Read essay
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            {urlForSanityRef(featuredPost.mainImage?.assetRef, 900) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={urlForSanityRef(featuredPost.mainImage?.assetRef, 900)!}
                alt={featuredPost.mainImage?.alt ?? featuredPost.title}
                className="aspect-[16/10] w-full rounded-[10px] object-cover"
              />
            ) : (
              <div
                className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[10px] p-6 text-ivory"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, rgba(60, 203, 240, 0.25), transparent 55%), linear-gradient(135deg, #050A1C 0%, #0A1333 55%, #1A3FD1 100%)",
                }}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan">
                  WESTMOUNT SOLUTIONS JOURNAL
                </span>
                <div>
                  <p className="font-display text-2xl font-semibold leading-snug text-ivory">
                    Growth Systems &amp; Executive Positioning
                  </p>
                  <p className="mt-1 text-xs text-mist">
                    Strategy · Brand · Performance
                  </p>
                </div>
              </div>
            )}
          </div>
          </Link>
        </ScrollReveal>
      )}

      {/* Remaining Article Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {restPosts.map((post, idx) => {
          const imgUrl = urlForSanityRef(post.mainImage?.assetRef, 800);
          return (
            <ScrollReveal key={post._id} delay={(idx % 3) * 0.08} className="flex">
              <Link
                href={`/blog/${post.slug}`}
                className="glass-card group flex w-full flex-col justify-between p-7"
              >
              <div>
                {imgUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imgUrl}
                    alt={post.mainImage?.alt ?? post.title}
                    className="mb-5 aspect-[16/9] w-full rounded-[10px] object-cover"
                  />
                )}

                <div className="flex items-center justify-between border-b border-deep/10 pb-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-royal">
                    {post.categories?.[0]?.title ?? "Insights"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-body2">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime} min
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-deep transition-colors group-hover:text-royal">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body2">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-deep/10 pt-4">
                <div className="text-xs text-body2">
                  <span className="font-semibold text-deep">
                    {post.author?.name ?? "WestMount Solutions Editorial"}
                  </span>{" "}
                  · {formatDate(post.publishedAt)}
                </div>
                <ArrowRight
                  className="h-4 w-4 text-royal transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
