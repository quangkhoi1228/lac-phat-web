import { mutation } from "./_generated/server";

const categories = [
  {
    slug: "hoa-chat-linh-vuc-inox",
    name: "Hoá chất lĩnh vực Inox",
    description: "Tẩy dầu, đánh bóng và xử lý bề mặt inox công nghiệp.",
    image: "/media/categories/inox.webp",
    order: 1,
  },
  {
    slug: "hoa-chat-linh-vuc-son-tinh-dien",
    name: "Hoá chất lĩnh vực sơn tĩnh điện",
    description: "Chuẩn bị bề mặt trước sơn tĩnh điện.",
    image: "/media/categories/son-tinh-dien.jpg",
    order: 2,
  },
  {
    slug: "hoa-chat-linh-vuc-xi-ma",
    name: "Hoá chất lĩnh vực xi mạ",
    description: "Hóa chất xi mạ và xử lý bề mặt kim loại màu.",
    image: "/media/categories/xi-ma.jpg",
    order: 3,
  },
  {
    slug: "hoa-chat-nganh-ton",
    name: "Hoá chất ngành tôn",
    description: "Tẩy dầu axit/kiềm tôn.",
    image: "/media/categories/ton.jpg",
    order: 4,
  },
  {
    slug: "hoa-chat-xu-ly-nhom",
    name: "Hoá chất xử lý nhôm",
    description: "Tẩy dầu, cromate nhôm.",
    image: "/media/categories/nhom.jpeg",
    order: 5,
  },
  {
    slug: "hoa-chat-xu-ly-nuoc",
    name: "Hoá chất xử lý nước",
    description: "Hóa chất xử lý nước công nghiệp.",
    image: "/media/categories/nuoc.jpg",
    order: 6,
  },
];

const products = [
  {
    slug: "hoa-chat-tay-dau-axit-ton-td-a-t",
    name: "Hóa chất tẩy dầu axit tôn TD-A.T",
    categorySlug: "hoa-chat-nganh-ton",
    sku: "TD-A.T",
    summary: "Tẩy dầu axit chuyên dụng cho bề mặt tôn.",
    description:
      "LPCLEANER TD-A.T dùng để tẩy dầu, tẩy gỉ và làm sạch bề mặt tôn.",
    image: "/media/products/Tay-dau-acid-ton-TD-A.T.jpg",
    published: true,
  },
  {
    slug: "hoa-chat-tay-dau-kiem-ton-dang-long-wo-t",
    name: "Hóa chất tẩy dầu kiềm tôn (dạng lỏng) WO-T",
    categorySlug: "hoa-chat-nganh-ton",
    sku: "WO-T",
    summary: "Tẩy dầu kiềm dạng lỏng cho tôn.",
    description: "LPCLEANER WO-T tẩy dầu kiềm dạng lỏng cho tôn.",
    image: "/media/products/LPCLEANER-WO-T-Chat-tay-dau-kiem-dang-long-copy.jpg",
    published: true,
  },
  {
    slug: "hoa-chat-h3po4",
    name: "Hoá chất H3PO4",
    categorySlug: "hoa-chat-linh-vuc-son-tinh-dien",
    sku: "H3PO4",
    summary: "Axit phosphoric dùng trong xử lý bề mặt.",
    description: "H3PO4 dùng trong photphat hóa và chuẩn bị sơn tĩnh điện.",
    image: "/media/products/Hoa-chat-H3PO4.png",
    published: true,
  },
  {
    slug: "hoa-chat-danh-bong-inox-lp-d50",
    name: "Hoá chất đánh bóng Inox LP-Đ50",
    categorySlug: "hoa-chat-linh-vuc-inox",
    sku: "LP-Đ50",
    summary: "Đánh bóng và làm sáng bề mặt inox.",
    description: "LP-Đ50 đánh bóng bề mặt inox công nghiệp.",
    image: "/media/products/Hoa-chat-danh-bong-inox-LP-D50.jpg",
    published: true,
  },
];

const posts = [
  {
    slug: "tam-quan-trong-cua-viec-xu-ly-be-mat-kim-loai",
    title: "Tầm quan trọng của việc xử lý bề mặt kim loại",
    excerpt: "Xử lý bề mặt quyết định chất lượng mạ và sơn tĩnh điện.",
    body: "Gia công bề mặt kim loại giúp bề mặt đồng đều, nhẵn và bám lớp mạ/sơn tốt hơn.",
    image: "/media/news/tam-quan-trong-cua-viec-xu-ly-be-mat-KL.jpg",
    publishedAt: "2024-12-19",
    published: true,
  },
];

const jobs = [
  {
    title: "Nhân viên kỹ thuật hóa chất",
    location: "Bình Dương / TP.HCM",
    type: "Toàn thời gian",
    description:
      "Hỗ trợ khách hàng về quy trình xử lý bề mặt, tư vấn sản phẩm và theo dõi chất lượng tại hiện trường.",
    active: true,
  },
  {
    title: "Nhân viên kinh doanh B2B",
    location: "TP.HCM",
    type: "Toàn thời gian",
    description:
      "Phát triển khách hàng công nghiệp trong ngành sơn tĩnh điện, xi mạ và xử lý kim loại.",
    active: true,
  },
];

/** Run once after `npx convex dev`: use Convex dashboard or `npx convex run seed:run` */
export const run = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("categories").first();
    if (existing) return { ok: true, skipped: true };

    for (const c of categories) await ctx.db.insert("categories", c);
    for (const p of products) await ctx.db.insert("products", p);
    for (const p of posts) await ctx.db.insert("posts", p);
    for (const j of jobs) await ctx.db.insert("jobs", j);

    return { ok: true, skipped: false };
  },
});
