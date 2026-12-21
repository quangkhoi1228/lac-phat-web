import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { company, getPost, posts } from "@/data/content";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return buildMetadata({
      title: "Tin tức",
      description: "Tin tức kỹ thuật Lạc Phát.",
      path: "/tin-tuc",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/tin-tuc/${post.slug}`,
    image: post.image,
    imageAlt: post.title,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <JsonLd
        data={[
          {
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            image: absoluteUrl(post.image),
            datePublished: post.publishedAt,
            inLanguage: "vi-VN",
            author: {
              "@type": "Organization",
              name: company.legalName,
            },
            publisher: {
              "@id": `${absoluteUrl("/").replace(/\/$/, "")}/#organization`,
            },
            mainEntityOfPage: absoluteUrl(`/tin-tuc/${post.slug}`),
          },
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Tin tức", path: "/tin-tuc" },
            { name: post.title, path: `/tin-tuc/${post.slug}` },
          ]),
        ]}
      />
      <Link
        href="/tin-tuc"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition hover:text-[var(--color-accent-dark)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại Tin tức
      </Link>

      <div className="mt-6 flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
        {formatDate(post.publishedAt)}
      </div>
      <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
        {post.title}
      </h1>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          sizes="768px"
          priority
        />
      </div>

      <div className="wp-content mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-6 text-base leading-relaxed text-[var(--color-secondary)] shadow-2xs md:p-8">
        {post.html ? (
          <div dangerouslySetInnerHTML={{ __html: post.html }} />
        ) : (
          <p className="whitespace-pre-line">{post.body}</p>
        )}
      </div>
    </article>
  );
}
