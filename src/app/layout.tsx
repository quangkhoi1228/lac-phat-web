import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { ContactFloat } from "@/components/ContactFloat";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import { company } from "@/data/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${company.legalName} | Hóa chất xử lý bề mặt`,
    template: `%s | ${company.name}`,
  },
  description: company.tagline,
  icons: {
    icon: "/media/brand/logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans selection:bg-[var(--color-accent)]/15 selection:text-[var(--color-accent)]">
        <Providers>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
          >
            Chuyển tới nội dung
          </a>
          <Suspense fallback={<div className="h-[73px] border-b border-[var(--color-border)] bg-[var(--color-background)]" />}>
            <Header />
          </Suspense>
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ContactFloat />
        </Providers>
      </body>
    </html>
  );
}
