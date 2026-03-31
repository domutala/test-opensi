import { defineContentConfig, defineCollection, z } from "@nuxt/content";

const commonSchema = z.object({
  links: z
    .array(
      z.object({
        label: z.string(),
        icon: z.string(),
        to: z.string(),
        target: z.string().optional(),
      })
    )
    .optional(),
});

export default defineContentConfig({
  collections: {
    docs_fr: defineCollection({
      type: "page",
      source: [{ include: "fr/docs/**/*" }],
      schema: commonSchema,
    }),
    docs_en: defineCollection({
      type: "page",
      source: [{ include: "en/docs/**/*" }],
      schema: commonSchema,
    }),
    docs_es: defineCollection({
      type: "page",
      source: [{ include: "es/docs/**/*" }],
      schema: commonSchema,
    }),
  },
});
