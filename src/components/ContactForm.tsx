"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export function ContactForm({ productSlug }: { productSlug?: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("idle");
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      company: String(form.get("company") || ""),
      message: String(form.get("message") || ""),
      productSlug,
    };

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("ok");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] transition outline-none placeholder:text-[var(--color-muted-foreground)]/70 focus:border-[var(--color-accent)] focus:bg-white focus:ring-2 focus:ring-[var(--color-accent)]/20";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--color-foreground)]">
            Họ tên <span className="text-[var(--color-brand-red)]">*</span>
          </span>
          <input
            required
            name="name"
            placeholder="Nguyễn Văn A"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--color-foreground)]">
            Email <span className="text-[var(--color-brand-red)]">*</span>
          </span>
          <input
            required
            type="email"
            name="email"
            placeholder="contact@company.com"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--color-foreground)]">
            Điện thoại
          </span>
          <input
            name="phone"
            placeholder="090x xxx xxx"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--color-foreground)]">
            Công ty
          </span>
          <input
            name="company"
            placeholder="Tên doanh nghiệp"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-[var(--color-foreground)]">
          Nội dung <span className="text-[var(--color-brand-red)]">*</span>
        </span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Mô tả nhu cầu xử lý bề mặt, quy mô bể hoặc mã sản phẩm cần báo giá..."
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-on-accent)] shadow-sm transition hover:bg-[var(--color-accent-dark)] disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {pending ? "Đang gửi yêu cầu..." : "Gửi yêu cầu tư vấn"}
      </button>

      {status === "ok" ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          Đã nhận yêu cầu. Đội ngũ kỹ thuật Lạc Phát sẽ liên hệ sớm.
        </div>
      ) : null}
      {status === "error" ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-[var(--color-destructive)]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Gửi chưa thành công. Vui lòng thử lại hoặc gọi hotline trực tiếp.
        </div>
      ) : null}
    </form>
  );
}
