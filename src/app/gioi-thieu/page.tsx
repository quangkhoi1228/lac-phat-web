import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileText,
  MapPin,
  Phone,
} from "lucide-react";
import { company } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Giới thiệu",
  description: `${company.about} ${company.aboutExtended}`,
  path: "/gioi-thieu",
});

export default function AboutPage() {
  const pillars =
    company.aboutBullets?.length > 0
      ? company.aboutBullets
      : [
          "Công nghệ hóa chất hiện đại chuyển giao từ Mỹ",
          "Chuyên sâu cho ngành sơn tĩnh điện, xi mạ, nhôm, tôn và inox",
          "Hai nhà máy tại Hưng Long, TP. Hồ Chí Minh và KCN Thái Hòa, Tây Ninh đáp ứng cung ứng ổn định",
          "Đội ngũ kỹ sư hỗ trợ kiểm tra bể và tối ưu quy trình tại nhà máy",
        ];

  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Giới thiệu", path: "/gioi-thieu" },
        ])}
      />
      <section className="bg-grid-industrial relative isolate overflow-hidden bg-[var(--color-primary)] py-16 text-white md:py-24">
        <Image
          src="/media/banners/banner-03-1.jpg"
          alt="Nhà máy và hoạt động sản xuất Lạc Phát"
          fill
          className="object-cover opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#172b4d]/90 via-[#172b4d]/75 to-[#172b4d]/30" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-gold)] uppercase">
            Giới thiệu doanh nghiệp
          </p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-5xl">
            {company.legalName}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 md:text-lg">
            {company.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
        <div className="space-y-6">
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-secondary)]">
            <p>{company.about}</p>
            <p>{company.aboutExtended}</p>
          </div>

          <div>
            <h2 className="mb-3 text-base font-bold text-[var(--color-foreground)]">
              Các mặt hàng Công ty chuyên cung cấp và sản xuất
            </h2>
            <ul className="space-y-2.5 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs">
              {pillars.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[var(--color-foreground)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs">
            <h2 className="text-base font-bold text-[var(--color-foreground)]">
              Hệ thống văn phòng & nhà máy
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-secondary)]">
              <li className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.office}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.headquarters}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.factory1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.factory2}</span>
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs">
                <FileText className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>MST: {company.taxId}</span>
              </li>
              <li className="flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--color-foreground)]">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <a href={`tel:${company.hotline.replace(/\./g, "")}`}>
                  Hotline: {company.hotlineDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/san-pham"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)]"
            >
              Xem danh mục sản phẩm <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-foreground)] transition hover:border-[var(--color-accent)]"
            >
              Liên hệ tư vấn
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { src: "/media/about/image-1-1.jpg", label: "Nhà máy sản xuất" },
            { src: "/media/categories/inox.webp", label: "Xử lý bề mặt Inox" },
            { src: "/media/categories/nhom.jpeg", label: "Xử lý nhôm" },
            { src: "/media/categories/nuoc.jpg", label: "Xử lý nước thải" },
          ].map((item) => (
            <div
              key={item.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm"
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-white">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
