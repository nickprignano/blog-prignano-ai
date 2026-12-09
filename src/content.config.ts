import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every post is a Markdown file in src/content/posts. The file name becomes
// the URL: src/content/posts/fslogix-sizing.md -> /posts/fslogix-sizing/.
// A post with missing or malformed front matter fails the build, so a broken
// post can't reach the live site.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1).max(200),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z
        .array(z.string().regex(/^[a-z0-9-]+$/, "tags are lowercase words joined by hyphens, like azure-virtual-desktop"))
        .default([]),
      draft: z.boolean().default(false),
      // The post's art, relative to the post: the post banner, home card and
      // social card. Every post needs one, made with ElevenLabs or another
      // image generator.
      image: image(),
    }),
});

// Comments Nick chose to publish by hand, one file per post:
// src/content/comments/<post>.json. Nothing gets here automatically: each
// comment is emailed to Nick (see the comment form in
// src/components/Comments.astro). He usually approves it from the email's
// links, which keeps it on prignano.ai's Worker instead; the email also has
// the entry to paste here as a fallback.
// Never add a commenter's email address here.
const comments = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/comments" }),
  schema: z.object({
    comments: z.array(
      z.object({
        name: z.string().min(1),
        date: z.coerce.date(),
        comment: z.string().min(1),
        // Nick's public answer, shown under the comment.
        reply: z.string().min(1).optional(),
      }).strict(),
    ),
  }),
});

export const collections = { posts, comments };
