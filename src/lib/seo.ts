import type { Metadata } from "next";
import { company } from "@/data/content";

export const DEFAULT_OG_IMAGE = "/media/banners/home-factory.png";
export const DEFAULT_DESCRIPTION =
  "Công ty TNHH Công nghệ UNIV-Lạc Phát cung cấp hóa chất xử lý bề mặt kim loại cho sơn tĩnh điện, xi mạ, nhôm, tôn và inox. Tư vấn kỹ thuật và báo giá tại TP. Hồ Chí Minh.";

export const SEO_KEYWORDS = [
  "hóa chất xử lý bề mặt",
  "hóa chất sơn tĩnh điện",
  "hóa chất xi mạ",
  "tẩy dầu kim loại",
  "photphat kẽm",
  "hóa chất nhôm",
  "hóa chất tôn",
  "hóa chất inox",
  "Lạc Phát",
  "UNIV-Lạc Phát",
];

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return stripTrailingSlash(explicit);

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${stripTrailingSlash(productionHost)}`;

  const vercelHost = process.env.VERCEL_URL?.trim();
  if (vercelHost) return `https://${stripTrailingSlash(vercelHost)}`;

  return "https://lacphat.vercel.app";
}

export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function truncateMeta(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  publishedTime,
  noIndex = false,
  absoluteTitle = false,
}: BuildMetadataInput): Metadata {
  const desc = truncateMeta(description);
  const socialTitle = absoluteTitle ? title : `${title} | ${company.name}`;
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: {
      canonical: path,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
      title: socialTitle,
      description: desc,
      url,
      type,
      locale: "vi_VN",
      siteName: company.legalName,
      images: [
        {
          url: image,
          alt: imageAlt || socialTitle,
        },
      ],
      ...(type === "article" && publishedTime
        ? { publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: desc,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${url}/#organization`,
    name: company.legalName,
    alternateName: company.name,
    url: `${url}/`,
    logo: absoluteUrl("/media/brand/logo.png"),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: DEFAULT_DESCRIPTION,
    email: company.email,
    telephone: company.hotline.replace(/\./g, ""),
    taxID: company.taxId,
    address: {
      "@type": "PostalAddress",
      streetAddress: "209/87 Bến Vân Đồn",
      addressLocality: "Phường Vĩnh Hội",
      addressRegion: "TP. Hồ Chí Minh",
      addressCountry: "VN",
    },
    areaServed: {
      "@type": "Country",
      name: "Việt Nam",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: company.hotline.replace(/\./g, ""),
        contactType: "sales",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
      {
        "@type": "ContactPoint",
        telephone: company.hotline2.replace(/\./g, ""),
        contactType: "customer support",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
    ],
  };
}

export function websiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url: `${url}/`,
    name: company.legalName,
    alternateName: company.name,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "vi-VN",
    publisher: { "@id": `${url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${url}/san-pham?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
