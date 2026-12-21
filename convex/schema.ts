import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  }).index("by_clerk", ["clerkId"]),

  categories: defineTable({
    slug: v.string(),
    name: v.string(),
    description: v.string(),
    image: v.string(),
    order: v.number(),
  }).index("by_slug", ["slug"]),

  products: defineTable({
    slug: v.string(),
    name: v.string(),
    categorySlug: v.string(),
    summary: v.string(),
    description: v.string(),
    image: v.string(),
    sku: v.optional(v.string()),
    published: v.boolean(),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["categorySlug"]),

  posts: defineTable({
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    body: v.string(),
    image: v.string(),
    publishedAt: v.string(),
    published: v.boolean(),
  }).index("by_slug", ["slug"]),

  inquiries: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    message: v.string(),
    productSlug: v.optional(v.string()),
    userId: v.optional(v.id("users")),
    status: v.union(
      v.literal("new"),
      v.literal("in_progress"),
      v.literal("closed"),
    ),
  }),

  jobs: defineTable({
    title: v.string(),
    location: v.string(),
    type: v.string(),
    description: v.string(),
    active: v.boolean(),
  }),
});
