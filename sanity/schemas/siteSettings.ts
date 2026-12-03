import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      initialValue: "Second Take",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo (optional)",
      type: "image",
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "homepageLayout",
      title: "Homepage Film Layout",
      type: "string",
      initialValue: "list",
      options: {
        list: [
          { title: "Horizontal Film List (Default)", value: "list" },
          { title: "Card Grid (3 columns)", value: "grid" },
          { title: "Slider / Auto-looping Reel", value: "slider" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featuredMovie",
      title: "Editor's Pick (Featured Movie)",
      type: "reference",
      to: [{ type: "movie" }],
    }),
    defineField({
      name: "themePreference",
      title: "Default Theme",
      type: "string",
      initialValue: "light",
      options: {
        list: [
          { title: "Light (Editorial Cream)", value: "light" },
          { title: "Dark (Cinema Charcoal)", value: "dark" },
          { title: "System Preference", value: "system" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Description",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    select: { title: "siteTitle", layout: "homepageLayout", theme: "themePreference" },
    prepare({ title, layout, theme }) {
      return {
        title: title ?? "Site Settings",
        subtitle: `Layout: ${layout ?? "grid"} · Theme: ${theme ?? "light"}`,
      };
    },
  },
});
