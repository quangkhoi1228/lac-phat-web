import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { ContactFloat } from "@/components/ContactFloat";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { company } from "@/data/content";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SEO_KEYWORDS,
  getSiteUrl,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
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

export const viewport: Viewport = {
  themeColor: "#172b4d",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${company.legalName} | Hóa chất xử lý bề mặt kim loại`,
    template: `%s | ${company.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: company.name,
  keywords: SEO_KEYWORDS,
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  publisher: company.legalName,
  category: "industrial chemicals",
  alternates: {
    canonical: "/",
    languages: {
      "vi-VN": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: company.legalName,
    title: `${company.legalName} | Hóa chất xử lý bề mặt kim loại`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1440,
        height: 518,
        alt: "Nhà máy hóa chất Lạc Phát",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.legalName} | Hóa chất xử lý bề mặt kim loại`,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: "/media/brand/logo-mark.png",
    apple: "/media/brand/logo-mark.png",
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
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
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
