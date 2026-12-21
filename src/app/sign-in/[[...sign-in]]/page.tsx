import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Đăng nhập",
  description: "Đăng nhập tài khoản Lạc Phát.",
  path: "/sign-in",
  noIndex: true,
});

export default function SignInPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Đăng nhập</h1>
        <p className="mt-3 text-[var(--color-muted-foreground)]">
          Thêm khóa Clerk vào <code>.env.local</code> để bật xác thực.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center px-4 py-16">
      <SignIn />
    </div>
  );
}
