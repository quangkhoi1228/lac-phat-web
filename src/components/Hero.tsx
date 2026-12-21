"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroes } from "@/data/content";

export function Hero() {
  const [index, setIndex] = useState(0);
  const hasMultipleSlides = heroes.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroes.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [hasMultipleSlides]);

  return (
    <section
      aria-roledescription={hasMultipleSlides ? "carousel" : undefined}
      aria-label="Banner Lạc Phát"
      className="relative overflow-hidden bg-[var(--color-primary)]"
    >
      <div className="relative aspect-[1440/518] w-full min-h-[180px] sm:min-h-[240px] md:min-h-[320px]">
        {heroes.map((slide, i) => (
          <Image
            key={`${slide.src}-${i}`}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            aria-hidden={i !== index}
            className={`object-cover transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            sizes="100vw"
          />
        ))}

        {hasMultipleSlides ? (
          <>
            <button
              type="button"
              aria-label="Slide trước"
              className="absolute top-1/2 left-3 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-[#172b4d]/45 p-2 text-white backdrop-blur-sm transition hover:bg-[#172b4d]/70 md:left-5"
              onClick={() =>
                setIndex((i) => (i - 1 + heroes.length) % heroes.length)
              }
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Slide sau"
              className="absolute top-1/2 right-3 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-[#172b4d]/45 p-2 text-white backdrop-blur-sm transition hover:bg-[#172b4d]/70 md:right-5"
              onClick={() => setIndex((i) => (i + 1) % heroes.length)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 md:bottom-4">
              {heroes.map((slide, i) => (
                <button
                  key={`${slide.src}-${i}`}
                  type="button"
                  aria-label={`Chuyển đến slide ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
