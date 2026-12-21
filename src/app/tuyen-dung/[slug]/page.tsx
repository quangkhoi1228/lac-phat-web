import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { company, getJob, jobs } from "@/data/content";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildMetadata,
  truncateMeta,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) {
    return buildMetadata({
      title: "Tuyển dụng",
      description: "Tin tuyển dụng Lạc Phát.",
      path: "/tuyen-dung",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: job.title,
    description: `${job.title} tại ${company.legalName}. ${company.tagline}`,
    path: `/tuyen-dung/${job.slug}`,
    image: job.image,
    imageAlt: job.title,
    type: "article",
    publishedTime: job.publishedAt,
  });
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <JsonLd
        data={[
          {
            "@type": "JobPosting",
            title: job.title,
            description: truncateMeta(job.body || job.excerpt, 5000),
            datePosted: job.publishedAt,
            hiringOrganization: {
              "@type": "Organization",
              name: company.legalName,
              sameAs: absoluteUrl("/"),
              logo: absoluteUrl("/media/brand/logo.png"),
            },
            jobLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressLocality: "TP. Hồ Chí Minh",
                addressCountry: "VN",
              },
            },
            employmentType: "FULL_TIME",
          },
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Tuyển dụng", path: "/tuyen-dung" },
            { name: job.title, path: `/tuyen-dung/${job.slug}` },
          ]),
        ]}
      />
      <Link
        href="/tuyen-dung"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition hover:text-[var(--color-accent-dark)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại Tuyển dụng
      </Link>

      <div className="mt-6 flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
        {formatDate(job.publishedAt)}
      </div>
      <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-4xl">
        {job.title}
      </h1>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
        <Image
          src={job.image}
          alt={job.title}
          fill
          className="object-cover"
          sizes="768px"
          priority
        />
      </div>

      <div className="wp-content mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-6 text-base leading-relaxed text-[var(--color-secondary)] shadow-2xs md:p-8">
        {job.html ? (
          <div
            dangerouslySetInnerHTML={{
              __html: job.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, ""),
            }}
          />
        ) : (
          <p className="whitespace-pre-line">{job.body}</p>
        )}
      </div>

      <div className="mt-8">
        <Link
          href="/lien-he"
          className="inline-flex rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)]"
        >
          Ứng tuyển / Liên hệ
        </Link>
      </div>
    </article>
  );
}
