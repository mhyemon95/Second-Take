import { defineField, defineType } from "sanity";

const ratingValidation = (rule: { required: () => { min: (n: number) => { max: (n: number) => unknown } } }) =>
  rule.required().min(0).max(5);

export const reviewType = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Review Title",
      type: "string",
      validation: (rule) => rule.required().min(3).max(140),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "movie",
      title: "Movie",
      type: "reference",
      to: [{ type: "movie" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "reviewerName",
      title: "Reviewer Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "reviewerAvatar",
      title: "Reviewer Avatar",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "reviewExcerpt",
      title: "Review Excerpt",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(260),
    }),
    defineField({
      name: "reviewBody",
      title: "Review Body",
      description: "Main review text (spoiler-free). Separate paragraphs with a blank line.",
      type: "text",
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "spoilerContent",
      title: "Spoiler Content",
      description: "Optional discussion hidden behind the Show Spoilers button. Separate paragraphs with a blank line.",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "storyRating",
      title: "Story Rating (0–5)",
      type: "number",
      validation: ratingValidation,
    }),
    defineField({
      name: "performancesRating",
      title: "Performances Rating (0–5)",
      type: "number",
      validation: ratingValidation,
    }),
    defineField({
      name: "visualsRating",
      title: "Visuals Rating (0–5)",
      type: "number",
      validation: ratingValidation,
    }),
    defineField({
      name: "overallRating",
      title: "Overall Rating (0–5)",
      type: "number",
      validation: ratingValidation,
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured Review",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "title",
      reviewer: "reviewerName",
      movie: "movie.title",
      rating: "overallRating",
    },
    prepare({ title, reviewer, movie, rating }) {
      return {
        title: title ?? "Untitled review",
        subtitle: [movie, reviewer, typeof rating === "number" ? `${rating}/5` : null].filter(Boolean).join(" · "),
      };
    },
  },
});
