import type { Metadata } from "next";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import {
  categories,
  getCategory,
  getProductsByCategory,
  products,
} from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { cn, matchesSearch, normalizeSearch } from "@/lib/utils";

type Props = {
  searchParams: Promise<{ category?: string; q?: string }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { category, q } = await searchParams;
  const selected = category ? getCategory(category) : undefined;
  const query = q?.trim();

  if (query) {
    return buildMetadata({
      title: `Tìm kiếm: ${query}`,
      description: `Kết quả tìm kiếm hóa chất xử lý bề mặt cho từ khóa “${query}” tại Lạc Phát.`,
      path: `/san-pham?q=${encodeURIComponent(query)}`,
      noIndex: true,
    });
  }

  if (selected) {
    return buildMetadata({
      title: selected.name,
      description: `${selected.description} Danh mục hóa chất Lạc Phát cho xử lý bề mặt kim loại.`,
      path: `/san-pham?category=${selected.slug}`,
      image: selected.image,
      imageAlt: selected.name,
    });
  }

  return buildMetadata({
    title: "Sản phẩm",
    description:
      "Danh mục hóa chất xử lý bề mặt kim loại Lạc Phát: tẩy dầu, photphat, định hình, xi mạ, nhôm, tôn, inox và xử lý nước.",
    path: "/san-pham",
  });
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, q } = await searchParams;
  let list = category ? getProductsByCategory(category) : products;

  if (q?.trim()) {
    const term = normalizeSearch(q);
    list = list.filter(
      (p) =>
        matchesSearch(p.name, term) ||
        matchesSearch(p.summary, term) ||
        matchesSearch(p.sku, term) ||
        matchesSearch(p.intro, term) ||
        matchesSearch(p.description, term),
    );
  }

  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Sản phẩm", path: "/san-pham" },
        ])}
      />
      <section className="bg-grid-light border-b border-[var(--color-border)] bg-gradient-to-br from-[#eef4fb] via-[#f8fafc] to-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-blue)] uppercase">
            Danh mục hóa chất
          </p>
          <div className="mt-2 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
                Sản phẩm Lạc Phát
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[var(--color-secondary)] md:text-base">
                Giải pháp hóa chất xử lý bề mặt kim loại cho sơn tĩnh điện, xi
                mạ, nhôm, tôn và inox.
              </p>
            </div>

            <form action="/san-pham" className="relative w-full md:w-80">
              {category ? (
                <input type="hidden" name="category" value={category} />
              ) : null}
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
              <input
                name="q"
                defaultValue={q ?? ""}
                placeholder="Tìm tên hóa chất, mã SKU..."
                className="w-full rounded-xl border border-[var(--color-border)] bg-white py-2.5 pr-4 pl-10 text-sm text-[var(--color-foreground)] shadow-2xs transition outline-none placeholder:text-[var(--color-muted-foreground)]/80 focus:border-[var(--color-brand-blue)] focus:ring-2 focus:ring-[var(--color-brand-blue)]/15"
              />
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <Link
            href={q ? `/san-pham?q=${encodeURIComponent(q)}` : "/san-pham"}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition",
              !category
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-xs"
                : "border-[var(--color-border)] bg-white text-[var(--color-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
            )}
          >
            Tất cả ({products.length})
          </Link>
          {categories.map((c) => {
            const count = getProductsByCategory(c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/san-pham?category=${c.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  category === c.slug
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-xs"
                    : "border-[var(--color-border)] bg-white text-[var(--color-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
                )}
              >
                {c.name} ({count})
              </Link>
            );
          })}
        </div>

        {q ? (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm">
            <p className="text-[var(--color-secondary)]">
              Kết quả cho{" "}
              <strong className="text-[var(--color-foreground)]">“{q}”</strong>:{" "}
              <span className="font-mono font-semibold text-[var(--color-accent)]">
                {list.length}
              </span>{" "}
              sản phẩm
            </p>
            <Link
              href={category ? `/san-pham?category=${category}` : "/san-pham"}
              className="inline-flex items-center gap-1 font-medium text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
            >
              <X className="h-4 w-4" /> Xóa tìm kiếm
            </Link>
          </div>
        ) : null}

        {list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-white p-12 text-center">
            <p className="text-base font-medium text-[var(--color-foreground)]">
              Không tìm thấy sản phẩm phù hợp.
            </p>
            <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
              Thử từ khóa khác hoặc xem toàn bộ danh mục hóa chất của Lạc Phát.
            </p>
            <Link
              href="/san-pham"
              className="mt-5 inline-flex rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)]"
            >
              Xem tất cả sản phẩm
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
