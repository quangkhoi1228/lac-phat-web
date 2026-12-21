import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/content";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-xl hover:shadow-slate-900/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-muted)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 25vw"
        />
        {product.sku ? (
          <span className="absolute top-3 left-3 rounded-md border border-[var(--color-brand-blue)]/20 bg-white/92 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-[var(--color-brand-blue)] uppercase shadow-2xs backdrop-blur-sm">
            {product.sku}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-accent)]">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {product.summary}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)]/70 pt-3.5 text-xs font-semibold text-[var(--color-accent)]">
          <span>Xem thông số kỹ thuật</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
