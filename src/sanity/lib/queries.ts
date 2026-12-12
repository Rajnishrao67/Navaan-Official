export const POSTS_QUERY = `
  *[_type == "post" && defined(slug.current)] | order(featured desc, publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featured,
    publishedAt,
    readTime,
    "mainImage": mainImage {
      "assetRef": asset._ref,
      "alt": coalesce(alt, ^.title)
    },
    "author": author->{
      name,
      role,
      "imageRef": image.asset._ref
    },
    "categories": categories[]->{
      title,
      "slug": slug.current
    }
  }
`;

export const POST_BY_SLUG_QUERY = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featured,
    publishedAt,
    readTime,
    seoTitle,
    seoDescription,
    "mainImage": mainImage {
      "assetRef": asset._ref,
      "alt": coalesce(alt, ^.title)
    },
    "author": author->{
      name,
      role,
      bio,
      "imageRef": image.asset._ref
    },
    "categories": categories[]->{
      title,
      "slug": slug.current
    },
    body
  }
`;

export const POST_SLUGS_QUERY = `
  *[_type == "post" && defined(slug.current)][].slug.current
`;
