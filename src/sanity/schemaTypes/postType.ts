import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
    }),
    defineField({
      name: "excerpt",
      title: "Executive Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "featured",
      title: "Feature at Top of Journal",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "mainImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative Text",
        }),
      ],
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "category" }] }],
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    }),
    defineField({
      name: "readTime",
      title: "Estimated Read Time (minutes)",
      type: "number",
      initialValue: 5,
    }),
    defineField({
      name: "body",
      title: "Article Body",
      type: "blockContent",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title (Optional)",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description (Optional)",
      type: "text",
      rows: 2,
    }),
  ],
});
