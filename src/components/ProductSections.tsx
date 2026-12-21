import { Check } from "lucide-react";
import type { Product } from "@/data/content";

function Section({
  index,
  title,
  children,
}: {
  index?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="scroll-mt-24 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs md:p-8">
      <div className="mb-5 flex items-center gap-3 border-b border-[var(--color-border)]/70 pb-4">
        {index ? (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)] font-mono text-xs font-bold text-white">
            {index}
          </span>
        ) : null}
        <h2 className="text-lg font-bold tracking-tight text-[var(--color-foreground)] md:text-xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-[var(--color-secondary)]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/12 text-[var(--color-accent)]">
            <Check className="h-3 w-3" />
          </span>
          <span>{item.replace(/^-\s*/, "")}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductSections({ product }: { product: Product }) {
  const hasStructured =
    (product.specs?.length ?? 0) > 0 ||
    (product.features?.length ?? 0) > 0 ||
    (product.mixing?.length ?? 0) > 0 ||
    (product.testing?.length ?? 0) > 0 ||
    (product.packaging?.length ?? 0) > 0;

  if (!hasStructured) {
    const text = product.body || product.description;
    const blocks = text
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);

    return (
      <div className="space-y-5 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs md:p-8">
        {blocks.map((block, i) => {
          const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
          const isList = lines.length > 1 && lines.every((l) => l.startsWith("- "));
          if (isList) {
            return <BulletList key={i} items={lines} />;
          }
          const heading =
            lines.length === 1 &&
            /^(?:\d+\.|mô tả|ứng dụng|đặc điểm|công dụng)/i.test(lines[0]);
          if (heading) {
            return (
              <h3
                key={i}
                className="border-t border-[var(--color-border)]/70 pt-4 text-base font-bold text-[var(--color-foreground)] first:border-t-0 first:pt-0"
              >
                {lines[0]}
              </h3>
            );
          }
          return (
            <p
              key={i}
              className="text-sm leading-relaxed whitespace-pre-line text-[var(--color-secondary)]"
            >
              {block}
            </p>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {product.intro ? (
        <Section title="Thông tin sản phẩm">
          <p className="text-sm leading-relaxed text-[var(--color-secondary)] md:text-base">
            {product.intro}
          </p>
        </Section>
      ) : null}

      {product.specs && product.specs.length > 0 ? (
        <Section index="01" title="Các chỉ tiêu kỹ thuật">
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--color-primary)] text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Diễn giải</th>
                  <th className="px-4 py-3 font-semibold">Tiêu chuẩn</th>
                </tr>
              </thead>
              <tbody>
                {product.specs.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={`border-t border-[var(--color-border)] ${
                      idx % 2 === 1 ? "bg-[var(--color-background)]/60" : "bg-white"
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-[var(--color-foreground)]">
                      {row.label}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--color-secondary)] md:text-sm">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {product.features && product.features.length > 0 ? (
        <Section index="02" title="Đặc tính & lưu ý">
          <BulletList items={product.features} />
        </Section>
      ) : null}

      {product.mixing && product.mixing.length > 0 ? (
        <Section index="03" title="Cách pha dung dịch">
          <BulletList items={product.mixing} />
        </Section>
      ) : null}

      {product.testing && product.testing.length > 0 ? (
        <Section index="04" title="Kiểm tra nồng độ & châm thêm hàng ngày">
          <BulletList items={product.testing} />
        </Section>
      ) : null}

      {product.packaging && product.packaging.length > 0 ? (
        <Section index="05" title="Bao bì & bảo quản">
          <BulletList items={product.packaging} />
        </Section>
      ) : null}

      {product.waste ? (
        <Section title="Xử lý nước thải">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-950">
            {product.waste}
          </div>
        </Section>
      ) : null}

      {product.extras?.map((ex) => (
        <Section key={ex.title} title={ex.title}>
          <p className="text-sm leading-relaxed whitespace-pre-line text-[var(--color-secondary)]">
            {ex.body}
          </p>
        </Section>
      ))}
    </div>
  );
}
