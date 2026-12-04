import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: ({ image }) => {
    const dimension = z.number().int().positive();
    const figure = z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().min(1),
      crop: z.tuple([dimension, dimension]).optional(),
      linework: z.boolean().default(false),
    });

    return z.object({
      slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      draft: z.boolean().default(true),
      title: z.string().min(1),
      order: z.number().int().positive(),
      description: z.string().min(1),
      type: z.string().min(1),
      location: z.string().optional(),
      role: z.string().optional(),
      credits: z
        .array(
          z.object({
            role: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .default([]),
      cover: figure,
      gallery: z.array(figure),
      comparisons: z
        .array(
          z.object({
            title: z.string(),
            images: z.tuple([figure, figure]),
          }),
        )
        .default([]),
      related: reference("projects").optional(),
    });
  },
});

export const collections = { projects };
