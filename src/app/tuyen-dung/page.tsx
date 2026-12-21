import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { jobs } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Tuyển dụng",
  description:
    "Cơ hội nghề nghiệp tại Công ty TNHH Công nghệ UNIV-Lạc Phát. Ứng tuyển vị trí kinh doanh hóa chất xử lý bề mặt kim loại.",
  path: "/tuyen-dung",
});

export default function CareersPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Tuyển dụng", path: "/tuyen-dung" },
        ])}
      />
      <section className="bg-grid-light border-b border-[var(--color-border)] bg-gradient-to-br from-[#eef4fb] via-[#f8fafc] to-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-blue)] uppercase">
            Cơ hội nghề nghiệp
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            Tuyển dụng
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-secondary)] md:text-base">
            Gia nhập đội ngũ Lạc Phát — đồng hành cùng khách hàng công nghiệp
            trên toàn quốc.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {jobs.map((job) => (
            <article
              key={job.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-2xs transition hover:border-[var(--color-accent)]/40 hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] bg-[var(--color-muted)]">
                <Image
                  src={job.image}
                  alt={job.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-muted-foreground)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {formatDate(job.publishedAt)}
                </p>
                <h2 className="mt-2 text-xl font-bold text-[var(--color-foreground)]">
                  {job.title}
                </h2>
                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-[var(--color-secondary)]">
                  {job.excerpt || job.body}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)]/70 pt-5">
                  <Link
                    href={`/tuyen-dung/${job.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)]"
                  >
                    Xem chi tiết <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted-foreground)]">
                    <Briefcase className="h-3.5 w-3.5" /> Toàn thời gian
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
