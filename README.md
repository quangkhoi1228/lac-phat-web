# Lạc Phát Web (Next.js + Convex + Clerk)

Repo độc lập cho website mới của Công ty Hóa chất Lạc Phát (tách khỏi WordPress tại `lac-phat/`).

## Stack

- **Next.js 16** (App Router) + Tailwind CSS 4
- **Convex** — database & backend functions
- **Clerk** — đăng nhập / đăng ký
- UI theo hướng **Trust & Authority** (UI UX Pro Max / [uupm.cc](https://uupm.cc))

## Chạy local

```bash
cd /Volumes/home/Project/lac-phat-web
cp .env.local.example .env.local
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) (hoặc port khác nếu 3000 đang bận).

Site chạy được ngay với dữ liệu seed + ảnh đã migrate trong `public/media/` — **không bắt buộc** có Convex/Clerk để xem UI.

## Bật Convex

```bash
npx convex dev
```

Sau khi tạo deployment:

1. Copy `NEXT_PUBLIC_CONVEX_URL` vào `.env.local`
2. Seed dữ liệu: `npx convex run seed:run`

## Bật Clerk

1. Tạo app tại [clerk.com](https://clerk.com)
2. Bật integration **Convex** trong Clerk Dashboard
3. Điền `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_SECRET_KEY`
4. Trên Convex:  
   `npx convex env set CLERK_JWT_ISSUER_DOMAIN https://xxx.clerk.accounts.dev`

## Trang đã có

| Route | Nội dung |
|-------|----------|
| `/` | Hero, về công ty, danh mục, sản phẩm, video, tin tức, đối tác |
| `/gioi-thieu` | Giới thiệu |
| `/san-pham` | Catalog + filter + search |
| `/san-pham/[slug]` | Chi tiết + form báo giá |
| `/video` | Video YouTube |
| `/tin-tuc` | Tin tức |
| `/tuyen-dung` | Tuyển dụng |
| `/lien-he` | Liên hệ |

## Ảnh migrate

Ảnh gốc từ WordPress nằm tại `public/media/` (brand, banners, products, categories, news, partners, about).
