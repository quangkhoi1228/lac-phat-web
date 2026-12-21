"use client";

import { MessageCircle, Phone } from "lucide-react";
import { company } from "@/data/content";

export function ContactFloat() {
  const phone = company.hotline.replace(/\./g, "");

  return (
    <div className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-3">
      <a
        href={`tel:${phone}`}
        aria-label={`Gọi hotline ${company.hotlineDisplay}`}
        className="group flex items-center gap-2.5"
      >
        <span className="pointer-events-none hidden rounded-lg bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition group-hover:opacity-100 md:block">
          Hotline: {company.hotlineDisplay}
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-red)] text-white shadow-lg ring-4 ring-[var(--color-brand-red)]/20 transition duration-200 group-hover:scale-105">
          <Phone className="h-5 w-5" />
        </span>
      </a>

      <a
        href={`https://zalo.me/${company.zalo}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat Zalo"
        className="group flex items-center gap-2.5"
      >
        <span className="pointer-events-none hidden rounded-lg bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition group-hover:opacity-100 md:block">
          Chat Zalo
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0068FF] text-xs font-bold tracking-tight text-white shadow-lg ring-4 ring-[#0068FF]/20 transition duration-200 group-hover:scale-105">
          Zalo
        </span>
      </a>

      <a
        href={company.facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Messenger"
        className="group flex items-center gap-2.5"
      >
        <span className="pointer-events-none hidden rounded-lg bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition group-hover:opacity-100 md:block">
          Facebook Messenger
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0084FF] text-white shadow-lg ring-4 ring-[#0084FF]/20 transition duration-200 group-hover:scale-105">
          <MessageCircle className="h-5 w-5" />
        </span>
      </a>
    </div>
  );
}
