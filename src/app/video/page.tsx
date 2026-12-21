import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { videos } from "@/data/content";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Video",
  description:
    "Video quy trình xử lý bề mặt kim loại trước sơn tĩnh điện và xi mạ công nghiệp của Lạc Phát.",
  path: "/video",
});

export default function VideoPage() {
  return (
    <div>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Video", path: "/video" },
          ]),
          {
            "@type": "ItemList",
            itemListElement: videos.map((video, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "VideoObject",
                name: video.title,
                thumbnailUrl: absoluteUrl(video.thumbnail),
                embedUrl: video.youtubeId
                  ? `https://www.youtube.com/embed/${video.youtubeId}`
                  : undefined,
                contentUrl: video.youtubeId
                  ? `https://www.youtube.com/watch?v=${video.youtubeId}`
                  : undefined,
              },
            })),
          },
        ]}
      />
      <section className="bg-grid-light border-b border-[var(--color-border)] bg-gradient-to-br from-[#eef4fb] via-[#f8fafc] to-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-blue)] uppercase">
            Thư viện thực tế
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            Video quy trình kỹ thuật
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-secondary)] md:text-base">
            Quy trình xử lý bề mặt kim loại trước sơn tĩnh điện và xi mạ công
            nghiệp.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <article
              key={v.slug}
              className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-2xs transition hover:shadow-lg"
            >
              {v.youtubeId ? (
                <div className="aspect-video bg-[var(--color-primary)]">
                  <iframe
                    title={v.title}
                    src={`https://www.youtube.com/embed/${v.youtubeId}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative aspect-video bg-[var(--color-muted)]">
                  <Image
                    src={v.thumbnail}
                    alt={v.title}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
              )}
              <div className="p-5">
                <h2 className="text-base font-bold leading-snug text-[var(--color-foreground)]">
                  {v.title}
                </h2>
                {v.youtubeId ? (
                  <Link
                    href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    Xem trên YouTube <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
