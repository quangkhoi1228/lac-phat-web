import productsJson from "./products.json";
import postsJson from "./posts.json";
import jobsJson from "./jobs.json";
import videosJson from "./videos.json";
import pagesJson from "./pages.json";
import companyCopy from "./company-copy.json";

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  categorySlugs?: string[];
  summary: string;
  description: string;
  image: string;
  sku?: string;
  intro?: string;
  specs?: ProductSpec[];
  features?: string[];
  mixing?: string[];
  testing?: string[];
  packaging?: string[];
  waste?: string;
  extras?: { title: string; body: string }[];
  body?: string;
  html?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  html?: string;
  image: string;
  publishedAt: string;
  categories?: string[];
};

export type Job = Post;

export type VideoItem = {
  slug: string;
  title: string;
  youtubeId?: string | null;
  thumbnail: string;
};

export type PageContent = {
  slug: string;
  title: string;
  html: string;
  text: string;
};

export const company = {
  name: "Lạc Phát",
  legalName: "CÔNG TY TNHH CÔNG NGHỆ UNIV-LẠC PHÁT",
  tagline: "Hóa chất xử lý bề mặt kim loại — sơn tĩnh điện, xi mạ, nhôm, tôn & inox",
  about: companyCopy.about,
  aboutExtended: companyCopy.aboutExtended,
  aboutBullets: companyCopy.aboutBullets as string[],
  homeAbout: companyCopy.homeAbout as string,
  taxId: "0305866900",
  hotline: "0904.134.979",
  hotline2: "0988.857.376",
  hotlineDisplay: "0904.134.979 - 0988.857.376",
  phone: "84.822119768",
  fax: "84.838254349",
  email: companyCopy.email,
  office: "VPĐD: 198 Võ Văn Kiệt, Phường Bến Thành, TP. Hồ Chí Minh",
  headquarters: "Trụ sở: 209/87 Bến Vân Đồn, Phường Vĩnh Hội, TP. Hồ Chí Minh",
  factory1: "Nhà máy 1: B4/17c, Ấp 2, Xã Hưng Long, TP. Hồ Chí Minh",
  factory2: "Nhà máy 2: KCN Thái Hòa, Tỉnh Tây Ninh (Nhà máy mới đang xây dựng)",
  zalo: "0904134979",
  facebook: "https://www.facebook.com/",
};

export const categories: Category[] = [
  {
    slug: "hoa-chat-linh-vuc-inox",
    name: "Hoá chất lĩnh vực Inox",
    description: "Tẩy dầu, đánh bóng và xử lý bề mặt inox công nghiệp.",
    image: "/media/categories/inox.webp",
  },
  {
    slug: "hoa-chat-linh-vuc-son-tinh-dien",
    name: "Hoá chất lĩnh vực sơn tĩnh điện",
    description: "Chuẩn bị bề mặt trước sơn tĩnh điện: tẩy dầu, photphat, định hình.",
    image: "/media/categories/son-tinh-dien.jpg",
  },
  {
    slug: "hoa-chat-linh-vuc-xi-ma",
    name: "Hoá chất lĩnh vực xi mạ",
    description: "Hóa chất xi mạ và xử lý bề mặt kim loại màu.",
    image: "/media/categories/xi-ma.jpg",
  },
  {
    slug: "hoa-chat-nganh-ton",
    name: "Hoá chất ngành tôn",
    description: "Tẩy dầu axit/kiềm tôn, xử lý bề mặt tôn trước gia công.",
    image: "/media/categories/ton.jpg",
  },
  {
    slug: "hoa-chat-xu-ly-nhom",
    name: "Hoá chất xử lý nhôm",
    description: "Tẩy dầu, cromate và xử lý bề mặt nhôm công nghiệp.",
    image: "/media/categories/nhom.jpeg",
  },
  {
    slug: "hoa-chat-xu-ly-nuoc",
    name: "Hoá chất xử lý nước",
    description: "Giải pháp hóa chất xử lý nước công nghiệp.",
    image: "/media/categories/nuoc.jpg",
  },
];

export const products: Product[] = productsJson as Product[];
export const posts: Post[] = postsJson as Post[];
export const jobs: Job[] = jobsJson as Job[];
export const videos: VideoItem[] = videosJson as VideoItem[];
export const pages = pagesJson as Record<string, PageContent>;

export const heroes = [
  {
    src: "/media/banners/banner-01-1.jpg",
    alt: "Chúc mừng năm mới từ Lạc Phát",
  },
  {
    src: "/media/banners/home-factory.png",
    alt: "Nhà máy hóa chất Lạc Phát",
  },
];

export const partners = [
  { name: "ST Co", image: "/media/partners/st-co.png", width: 118, height: 113 },
  {
    name: "Tôn Đông Á",
    image: "/media/partners/ton-dong-a.png",
    width: 186,
    height: 105,
  },
  {
    name: "Tân Á Đại Thành",
    image: "/media/partners/tan-a-dai-thanh.png",
    width: 212,
    height: 81,
  },
  { name: "SSSC", image: "/media/partners/sssc.png", width: 210, height: 79 },
  { name: "Rinnai", image: "/media/partners/rinnai.png", width: 135, height: 123 },
];

export const nav = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/video", label: "Video" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
  { href: "/lien-he", label: "Liên hệ" },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter(
    (p) =>
      p.categorySlug === slug ||
      (p.categorySlugs?.includes(slug) ?? false),
  );
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
