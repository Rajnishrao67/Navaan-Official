import { BlogPost, fallbackBlogPosts } from "@/data/blogFallback";
import { isSanityConfigured, sanityEnv } from "@/sanity/env";
import {
  POST_BY_SLUG_QUERY,
  POST_SLUGS_QUERY,
  POSTS_QUERY,
} from "@/sanity/lib/queries";

async function sanityFetch<T>(
  query: string,
  params: Record<string, string> = {}
): Promise<T | null> {
  if (!isSanityConfigured()) return null;

  const url = new URL(
    `https://${sanityEnv.projectId}.api.sanity.io/v${sanityEnv.apiVersion}/data/query/${sanityEnv.dataset}`
  );
  url.searchParams.set("query", query);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  }

  let response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    next: { revalidate: 60, tags: ["sanity-post"] },
  });

  if (
    (response.status === 401 || response.status === 403) &&
    sanityEnv.readToken
  ) {
    response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${sanityEnv.readToken}`,
      },
      next: { revalidate: 60, tags: ["sanity-post"] },
    });
  }

  if (!response.ok) {
    throw new Error(`Sanity query failed (${response.status})`);
  }

  const json = (await response.json()) as { result: T };
  return json.result;
}

export async function getAllBlogPosts(): Promise<{
  posts: BlogPost[];
  source: "sanity" | "starter";
}> {
  if (!isSanityConfigured()) {
    return { posts: fallbackBlogPosts, source: "starter" };
  }

  try {
    const result = await sanityFetch<BlogPost[]>(POSTS_QUERY);
    if (result && result.length > 0) {
      return { posts: result, source: "sanity" };
    }
    return { posts: fallbackBlogPosts, source: "starter" };
  } catch (err) {
    console.error("[Sanity getAllBlogPosts fallback]", err);
    return { posts: fallbackBlogPosts, source: "starter" };
  }
}

export async function getBlogPostBySlug(slug: string): Promise<{
  post: BlogPost | null;
  source: "sanity" | "starter";
}> {
  if (isSanityConfigured()) {
    try {
      const result = await sanityFetch<BlogPost | null>(POST_BY_SLUG_QUERY, {
        slug,
      });
      if (result) {
        return { post: result, source: "sanity" };
      }
    } catch (err) {
      console.error("[Sanity getBlogPostBySlug fallback]", err);
    }
  }

  const fallback =
    fallbackBlogPosts.find((item) => item.slug === slug) ?? null;
  return { post: fallback, source: "starter" };
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const fallbackSlugs = fallbackBlogPosts.map((p) => p.slug);
  if (!isSanityConfigured()) return fallbackSlugs;

  try {
    const sanitySlugs = await sanityFetch<string[]>(POST_SLUGS_QUERY);
    if (!sanitySlugs || sanitySlugs.length === 0) return fallbackSlugs;
    return Array.from(new Set([...sanitySlugs, ...fallbackSlugs]));
  } catch {
    return fallbackSlugs;
  }
}
