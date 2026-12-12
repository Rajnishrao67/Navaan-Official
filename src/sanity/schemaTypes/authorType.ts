export const authorType = {
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "role",
      title: "Role",
      type: "string",
    },
    {
      name: "image",
      title: "Portrait",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "bio",
      title: "Short Bio",
      type: "text",
    },
  ],
} as const;
