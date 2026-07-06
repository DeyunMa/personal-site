import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([])
  })
});

const link = z.object({
  label: z.string(),
  href: z.string()
});

const card = z.object({
  title: z.string(),
  description: z.string(),
  href: z.string().default("/writing/"),
  icon: z.string().default(""),
  color: z.enum(["teal", "amber", "blue"]).default("teal"),
  action: z.string().optional(),
  topics: z.array(z.string()).default([])
});

const homepage = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/homepage" }),
  schema: z.object({
    hero: z.object({
      title: z.string(),
      eyebrow: z.string().optional(),
      headline: z.string(),
      highlight: z.string(),
      description: z.string(),
      primaryCta: link,
      secondaryCta: link,
      features: z.array(z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string()
      }))
    }),
    learningMap: z.object({
      title: z.string(),
      description: z.string(),
      link: link,
      pillars: z.array(card)
    }),
    communityStrip: z.object({
      text: z.string(),
      link: link
    }),
    learningPath: z.object({
      title: z.string(),
      description: z.string(),
      rows: z.array(z.object({
        title: z.string(),
        description: z.string(),
        color: z.enum(["teal", "amber", "blue"]).default("teal"),
        icon: z.string(),
        steps: z.array(z.string())
      }))
    }),
    projects: z.object({
      title: z.string(),
      description: z.string(),
      link: link,
      cards: z.array(card)
    }),
    cloud: z.object({
      title: z.string(),
      description: z.string(),
      link: link,
      nodes: z.array(z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string()
      })),
      outcomes: z.array(z.string()).default([])
    }),
    community: z.object({
      title: z.string(),
      description: z.string(),
      link: link,
      points: z.array(z.string())
    })
  })
});

export const collections = { homepage, writing };
