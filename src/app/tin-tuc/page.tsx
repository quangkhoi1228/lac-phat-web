import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { posts } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Tin tức",
  description:
    "Tin tức và bài viết kỹ thuật về xử lý bề mặt kim loại, phốt phát kẽm, sơn tĩnh điện và xi mạ từ Lạc Phát.",
  path: "/tin-tuc",
});

export default function NewsPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Tin tức", path: "/tin-tuc" },
        ])}
      />
      <section className="bg-grid-light border-b border-[var(--color-border)] bg-gradient-to-br from-[#eef4fb] via-[#f8fafc] to-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-blue)] uppercase">
            Kiến thức chuyên ngành
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            Tin tức & Bài viết kỹ thuật
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-secondary)] md:text-base">
            Kinh nghiệm vận hành bể xử lý bề mặt, kiểm soát nồng độ và cập nhật
            từ Lạc Phát.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/tin-tuc/${post.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-xl sm:grid-cols-[240px_1fr]"
            >
              <div className="relative min-h-48 overflow-hidden bg-[var(--color-muted)]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="240px"
                />
              </div>
              <div className="flex flex-col p-6">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-muted-foreground)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {formatDate(post.publishedAt)}
                </p>
                <h2 className="mt-2.5 text-lg font-bold leading-snug text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-accent)]">
                  {post.title}
                </h2>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)]">
                  Đọc chi tiết{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
