import type { Metadata } from "next";
import { Building2, Factory, FileText, MapPin, Phone, Printer } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Liên hệ",
  description: `Liên hệ ${company.legalName} để tư vấn hóa chất xử lý bề mặt và báo giá. Hotline ${company.hotlineDisplay}. Email ${company.email}.`,
  path: "/lien-he",
});

export default function ContactPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Liên hệ", path: "/lien-he" },
        ])}
      />
      <section className="bg-grid-light border-b border-[var(--color-border)] bg-gradient-to-br from-[#eef4fb] via-[#f8fafc] to-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[var(--color-brand-blue)] uppercase">
            Hỗ trợ kỹ thuật & Báo giá
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            Liên hệ Lạc Phát
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-secondary)] md:text-base">
            Tư vấn kỹ thuật, báo giá hóa chất công nghiệp và hỗ trợ tối ưu quy
            trình xử lý bề mặt kim loại.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[0.95fr_1.05fr] md:px-6 md:py-16">
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[var(--color-foreground)]">
              Kết nối trực tiếp
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${company.hotline.replace(/\./g, "")}`}
                className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 transition hover:border-[var(--color-accent)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase">
                    Hotline
                  </p>
                  <p className="font-mono text-sm font-bold text-[var(--color-foreground)]">
                    {company.hotlineDisplay}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  <Printer className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase">
                    Tel / Fax
                  </p>
                  <p className="font-mono text-xs font-semibold text-[var(--color-foreground)]">
                    {company.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[var(--color-foreground)]">
              Địa chỉ văn phòng & nhà máy
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--color-secondary)]">
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.office}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.headquarters}</span>
              </li>
              <li className="flex items-start gap-3">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.factory1}</span>
              </li>
              <li className="flex items-start gap-3">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{company.factory2}</span>
              </li>
              <li className="flex items-center gap-3 border-t border-[var(--color-border)] pt-3 font-mono text-xs text-[var(--color-muted-foreground)]">
                <FileText className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>MST: {company.taxId} • Fax: {company.fax}</span>
              </li>
              <li className="flex items-center gap-3 font-mono text-sm font-semibold text-[var(--color-foreground)]">
                <span className="text-[var(--color-accent)]">@</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-bold text-[var(--color-foreground)]">
            Gửi yêu cầu báo giá
          </h2>
          <p className="mt-1.5 mb-6 text-sm text-[var(--color-muted-foreground)]">
            Điền thông tin bên dưới — bộ phận kỹ thuật & kinh doanh sẽ phản hồi
            trong giờ làm việc.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
