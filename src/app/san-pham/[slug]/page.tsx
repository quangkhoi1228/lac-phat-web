import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ProductSections } from "@/components/ProductSections";
import {
  company,
  getCategory,
  getProduct,
  getProductsByCategory,
  products,
} from "@/data/content";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return buildMetadata({
      title: "Sản phẩm",
      description: "Sản phẩm hóa chất xử lý bề mặt Lạc Phát.",
      path: "/san-pham",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: product.name,
    description: product.intro || product.summary,
    path: `/san-pham/${product.slug}`,
    image: product.image,
    imageAlt: product.name,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  const highlightSpecs = product.specs?.slice(0, 4) ?? [];

  const productUrl = absoluteUrl(`/san-pham/${product.slug}`);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={[
          {
            "@type": "Product",
            name: product.name,
            sku: product.sku,
            image: absoluteUrl(product.image),
            description: product.intro || product.summary,
            brand: {
              "@type": "Brand",
              name: company.name,
            },
            manufacturer: {
              "@id": `${absoluteUrl("/").replace(/\/$/, "")}/#organization`,
            },
            category: category?.name,
            url: productUrl,
          },
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Sản phẩm", path: "/san-pham" },
            ...(category
              ? [
                  {
                    name: category.name,
                    path: `/san-pham?category=${category.slug}`,
                  },
                ]
              : []),
            { name: product.name, path: `/san-pham/${product.slug}` },
          ]),
        ]}
      />
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-[var(--color-muted-foreground)]"
      >
        <Link href="/" className="transition hover:text-[var(--color-accent)]">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href="/san-pham"
          className="transition hover:text-[var(--color-accent)]"
        >
          Sản phẩm
        </Link>
        {category ? (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/san-pham?category=${category.slug}`}
              className="transition hover:text-[var(--color-accent)]"
            >
              {category.name}
            </Link>
          </>
        ) : null}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[var(--color-foreground)]">
          {product.name}
        </span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm lg:sticky lg:top-28 lg:self-start">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 45vw"
            priority
          />
          {category ? (
            <span className="absolute top-4 left-4 rounded-lg bg-[var(--color-primary)]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              {category.name}
            </span>
          ) : null}
        </div>

        <div>
          {product.sku ? (
            <span className="inline-flex rounded-md border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/10 px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[var(--color-accent)] uppercase">
              SKU: {product.sku}
            </span>
          ) : null}
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-secondary)] md:text-lg">
            {product.summary}
          </p>

          {highlightSpecs.length > 0 ? (
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {highlightSpecs.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-3.5 shadow-2xs"
                >
                  <dt className="text-[11px] font-bold tracking-wider text-[var(--color-muted-foreground)] uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--color-foreground)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[var(--color-foreground)]">
              Yêu cầu báo giá & tài liệu kỹ thuật
            </h2>
            <p className="mt-1 mb-5 text-sm text-[var(--color-muted-foreground)]">
              Để lại thông tin, đội ngũ kỹ thuật Lạc Phát sẽ liên hệ tư vấn
              công thức và báo giá chi tiết.
            </p>
            <ContactForm productSlug={product.slug} />
          </div>
        </div>
      </div>

      <div className="mt-14 max-w-4xl">
        <ProductSections product={product} />
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-[var(--color-border)] pt-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight">
              Sản phẩm cùng danh mục
            </h2>
            {category ? (
              <Link
                href={`/san-pham?category=${category.slug}`}
                className="text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                Xem thêm
              </Link>
            ) : null}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
