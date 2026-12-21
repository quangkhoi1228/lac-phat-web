import Image from "next/image";
import Link from "next/link";
import { Building2, Factory, FileText, Mail, MapPin, Phone } from "lucide-react";
import { company, nav } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-grid-industrial relative mt-auto border-t border-white/10 bg-[var(--color-primary)] text-white">
      <div className="h-0.5 w-full bg-gradient-to-r from-[var(--color-brand-blue)] via-[var(--color-brand-red)]/80 to-[var(--color-brand-blue)]" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.35fr_0.85fr_1.3fr] md:px-6 lg:py-16">
        <div>
          <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
            <Image
              src="/media/brand/logo.svg"
              alt={company.name}
              width={170}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed font-medium text-white/90">
            {company.legalName}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
            {company.tagline}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/80">
            <FileText className="h-3.5 w-3.5 text-[var(--color-brand-gold)]" />
            MST: {company.taxId}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[var(--color-brand-gold)] uppercase">
            Điều hướng
          </p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center text-sm text-white/75 transition hover:translate-x-1 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[var(--color-brand-gold)] uppercase">
            Thông tin liên hệ
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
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
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              <span>
                Tel: {company.phone} | Fax: {company.fax}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li className="flex flex-wrap gap-2 pt-1">
              <a
                href={`tel:${company.hotline.replace(/\./g, "")}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 font-mono text-sm font-semibold text-white transition hover:border-[var(--color-brand-gold)]/60 hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-[var(--color-brand-gold)]" />
                {company.hotline}
              </a>
              <a
                href={`tel:${company.hotline2.replace(/\./g, "")}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 font-mono text-sm font-semibold text-white transition hover:border-[var(--color-brand-gold)]/60 hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-[var(--color-brand-gold)]" />
                {company.hotline2}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-white/55 sm:flex-row md:px-6">
          <p>© {new Date().getFullYear()} {company.name}. Bảo lưu mọi quyền.</p>
          <p>Hóa chất xử lý bề mặt kim loại công nghiệp</p>
        </div>
      </div>
    </footer>
  );
}
