import type { MetadataRoute } from "next";
import { categories, jobs, posts, products } from "@/data/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/gioi-thieu"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/san-pham"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/video"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/tin-tuc"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/tuyen-dung"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/lien-he"), changeFrequency: "monthly", priority: 0.8 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: absoluteUrl(`/san-pham?category=${category.slug}`),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: absoluteUrl(`/san-pham/${product.slug}`),
    changeFrequency: "weekly",
    priority: 0.8,
    images: [absoluteUrl(product.image)],
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/tin-tuc/${post.slug}`),
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
    images: [absoluteUrl(post.image)],
  }));

  const jobRoutes: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: absoluteUrl(`/tuyen-dung/${job.slug}`),
    lastModified: job.publishedAt,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...postRoutes,
    ...jobRoutes,
  ];
}
