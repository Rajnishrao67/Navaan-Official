export const postType = {
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Headline",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
    },
    {
      name: "excerpt",
      title: "Executive Summary",
      type: "text",
      rows: 3,
    },
    {
      name: "featured",
      title: "Feature at Top of Journal",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
    },
    {
      name: "mainImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    },
    {
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "category" }] }],
    },
    {
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    },
    {
      name: "readTime",
      title: "Estimated Read Time (minutes)",
      type: "number",
      initialValue: 5,
    },
    {
      name: "body",
      title: "Article Body",
      type: "blockContent",
    },
    {
      name: "seoTitle",
      title: "SEO Title (Optional)",
      type: "string",
    },
    {
      name: "seoDescription",
      title: "SEO Description (Optional)",
      type: "text",
      rows: 2,
    },
  ],
} as const;
