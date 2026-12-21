import { v } from "convex/values";
import { query } from "./_generated/server";

export const list = query({
  args: {
    categorySlug: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.categorySlug) {
      return await ctx.db
        .query("products")
        .withIndex("by_category", (q) =>
          q.eq("categorySlug", args.categorySlug!),
        )
        .collect();
    }
    return await ctx.db.query("products").collect();
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const search = query({
  args: { q: v.string() },
  handler: async (ctx, args) => {
    const term = args.q.trim().toLowerCase();
    if (!term) return [];
    const all = await ctx.db.query("products").collect();
    return all.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        (p.sku?.toLowerCase().includes(term) ?? false),
    );
  },
});
