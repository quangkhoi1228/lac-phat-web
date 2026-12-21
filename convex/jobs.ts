import { query } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("jobs").collect();
    return rows.filter((j) => j.active);
  },
});
