import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/data/content";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/san-pham?category=${category.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-primary)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-xl"
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width:768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06183d]/95 via-[#0a2458]/45 to-[#0150c9]/10 transition-opacity duration-300" />
      </div>

      <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="text-lg font-bold tracking-tight text-white">
          {category.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/80">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
