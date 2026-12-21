import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Phone, Play } from "lucide-react";
import { CategoryCard } from "@/components/CategoryCard";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import {
  categories,
  company,
  partners,
  posts,
  products,
  videos,
} from "@/data/content";
import { DEFAULT_DESCRIPTION, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: `${company.legalName} | Hóa chất xử lý bề mặt kim loại`,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const capabilities =
    company.aboutBullets?.length > 0
      ? company.aboutBullets.slice(0, 4)
      : [
          "Công nghệ hiện đại chuyển giao từ Mỹ",
          "Đáp ứng tiêu chuẩn khắt khe ngành sơn tĩnh điện & xi mạ",
          "Hỗ trợ kỹ thuật kiểm tra bể và tối ưu chi phí vận hành",
        ];

  return (
    <>
      <h1 className="sr-only">
        {company.legalName} — Hóa chất xử lý bề mặt kim loại
      </h1>
      <Hero />

      <section className="bg-grid-industrial relative overflow-hidden bg-[var(--color-primary)] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-gold)] uppercase">
              Về Lạc Phát
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
              Nền tảng hóa chất cho xử lý bề mặt kim loại
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80">
              {company.about}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              {company.aboutExtended}
            </p>

            <ul className="mt-6 space-y-2.5">
              {capabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-white/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-gold)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/gioi-thieu"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/45 hover:bg-white/20"
            >
              Tìm hiểu năng lực sản xuất
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {[
              { src: "/media/about/image-1-1.jpg", label: "Dây chuyền xử lý" },
              { src: "/media/categories/xi-ma.jpg", label: "Công nghệ xi mạ" },
              { src: "/media/categories/son-tinh-dien.jpg", label: "Sơn tĩnh điện" },
              { src: "/media/banners/banner-td.jpg", label: "Kiểm soát chất lượng" },
            ].map((item) => (
              <div
                key={item.src}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-white/90">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-accent)] uppercase">
              Lĩnh vực ứng dụng
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
              Danh mục sản phẩm
            </h2>
          </div>
          <Link
            href="/san-pham"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition hover:text-[var(--color-accent-dark)]"
          >
            Xem tất cả danh mục
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      <section className="bg-grid-light border-y border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-accent)] uppercase">
                Sản phẩm nổi bật
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
                Hóa chất tiêu biểu
              </h2>
            </div>
            <Link
              href="/san-pham"
              className="group inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2.5 text-sm font-semibold text-[var(--color-foreground)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Xem toàn bộ ({products.length})
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-accent)] uppercase">
              Thư viện thực tế
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
              Video quy trình kỹ thuật
            </h2>
          </div>
          <Link
            href="/video"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
          >
            Xem tất cả video
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {videos.map((v) => (
            <Link
              key={v.slug}
              href={
                v.youtubeId
                  ? `https://www.youtube.com/watch?v=${v.youtubeId}`
                  : "/video"
              }
              target={v.youtubeId ? "_blank" : undefined}
              rel={v.youtubeId ? "noreferrer" : undefined}
              className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden bg-[var(--color-primary)]">
                <Image
                  src={v.thumbnail}
                  alt={v.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-[#172b4d]/25 transition-colors group-hover:bg-[#172b4d]/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--color-accent)]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-bold tracking-wider text-[var(--color-accent)] uppercase">
                  Video quy trình
                </p>
                <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-accent)]">
                  {v.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-accent)] uppercase">
                Kiến thức ngành
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
                Tin tức & Bài viết kỹ thuật
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
            >
              Xem tất cả bài viết
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/tin-tuc/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:bg-white hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 25vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-muted-foreground)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    {formatDate(post.publishedAt)}
                  </p>
                  <h3 className="mt-2.5 line-clamp-2 text-base font-bold leading-snug text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-accent)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)]">
                    Đọc tiếp <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--color-accent)] md:text-3xl">
          Đối tác
        </h2>

        <div className="mt-10 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:mt-12 md:grid-cols-5 md:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-[96px] items-center justify-center md:h-[120px]"
            >
              <Image
                src={partner.image}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="h-[80px] w-auto max-w-[160px] object-contain md:h-[110px] md:max-w-[200px]"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-24">
        <div className="bg-grid-industrial relative overflow-hidden rounded-3xl bg-[var(--color-primary)] px-6 py-12 text-white shadow-2xl md:px-12 md:py-16">
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-gold)] uppercase">
                Tư vấn & Báo giá B2B
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-4xl">
                Cần tư vấn quy trình xử lý bề mặt cho nhà máy?
              </h2>
              <p className="mt-3 text-base text-white/75">
                Đội ngũ kỹ thuật Lạc Phát sẵn sàng khảo sát, đề xuất công thức pha
                chế và báo giá tối ưu cho dây chuyền của Quý doanh nghiệp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${company.hotline.replace(/\./g, "")}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 font-mono text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-[var(--color-brand-gold)]" />
                {company.hotlineDisplay}
              </a>
              <Link
                href="/lien-he"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--color-accent)]/30 transition hover:bg-[var(--color-accent-dark)]"
              >
                Gửi yêu cầu báo giá <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
