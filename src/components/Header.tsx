"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Phone, Search, ShieldCheck, X } from "lucide-react";
import { FormEvent, useState } from "react";
import dynamic from "next/dynamic";
import { company, nav } from "@/data/content";
import { cn } from "@/lib/utils";

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
const AuthButtons = dynamic(() =>
  import("./AuthButtons").then((m) => m.AuthButtons),
);

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    setOpen(false);
    router.push(`/san-pham?q=${encodeURIComponent(term)}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/92 shadow-2xs backdrop-blur-xl">
      <div className="hidden border-b border-[var(--color-border)] bg-[var(--color-muted)]/70 text-xs text-[var(--color-secondary)] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 md:px-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-primary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-brand-blue)]" />
              Giải pháp hóa chất xử lý bề mặt công nghiệp chuẩn Mỹ
            </span>
            <span className="hidden text-[var(--color-border)] lg:inline">|</span>
            <span className="hidden text-[var(--color-muted-foreground)] lg:inline">
              {company.office}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${company.hotline.replace(/\./g, "")}`}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-accent)]"
            >
              <Phone className="h-3 w-3 text-[var(--color-accent)]" />
              {company.hotlineDisplay}
            </a>
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-1 font-semibold text-[var(--color-brand-blue)] transition hover:underline"
            >
              Báo giá nhanh <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <Image
            src="/media/brand/logo.svg"
            alt={company.name}
            width={180}
            height={38}
            className="h-9 w-auto object-contain md:h-10"
            priority
          />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="ml-auto hidden items-center gap-1 lg:flex"
        >
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-[var(--color-accent)]/10 font-semibold text-[var(--color-accent)]"
                    : "text-[var(--color-secondary)] hover:bg-[var(--color-muted)] hover:text-[var(--color-primary)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <form
          action="/san-pham"
          onSubmit={handleSearch}
          className="relative hidden w-48 xl:block"
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
          <input
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm hóa chất, SKU..."
            aria-label="Tìm kiếm sản phẩm"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] py-2 pr-3 pl-9 text-sm text-[var(--color-foreground)] transition outline-none placeholder:text-[var(--color-muted-foreground)]/80 focus:border-[var(--color-accent)] focus:bg-white focus:ring-2 focus:ring-[var(--color-accent)]/20"
          />
        </form>

        {hasClerk ? <AuthButtons /> : null}

        <button
          type="button"
          className="ml-auto cursor-pointer rounded-lg border border-[var(--color-border)] bg-white p-2 text-[var(--color-primary)] transition hover:bg-[var(--color-muted)] lg:ml-0 lg:hidden"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--color-border)] bg-white px-4 py-4 shadow-lg lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
            <input
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm sản phẩm, mã SKU..."
              aria-label="Tìm kiếm sản phẩm"
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] py-2.5 pr-3 pl-9 text-sm outline-none focus:border-[var(--color-accent)] focus:bg-white focus:ring-2 focus:ring-[var(--color-accent)]/20"
            />
          </form>
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3.5 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-[var(--color-accent)]/10 font-semibold text-[var(--color-accent)]"
                      : "text-[var(--color-primary)] hover:bg-[var(--color-muted)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[var(--color-border)] pt-4">
            <a
              href={`tel:${company.hotline.replace(/\./g, "")}`}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Gọi hotline: {company.hotlineDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
