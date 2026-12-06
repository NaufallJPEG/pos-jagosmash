<div align="center">

<img src="public/logo-jagosmash.jpg" alt="Logo JAGOSMASH Sport" width="104" />

# JAGOSMASH POS

**Sistem point-of-sale dan manajemen toko untuk JAGOSMASH Sport — toko perlengkapan bulu tangkis.**

Dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, dan Prisma.

[![CI](https://github.com/NaufallJPEG/pos-jagosmash/actions/workflows/ci.yml/badge.svg)](https://github.com/NaufallJPEG/pos-jagosmash/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E.svg)](LICENSE)

</div>

---

## Tentang Proyek

**JAGOSMASH POS** adalah aplikasi manajemen toko yang dirancang untuk kebutuhan toko perlengkapan bulu tangkis: mulai dari penjualan di kasir, pengelolaan stok, layanan stringing raket, hingga laporan penjualan.

Proyek ini menekankan **design system yang konsisten**, **skema data yang lengkap**, dan **struktur kode yang mudah dikembangkan** — cocok dijadikan fondasi aplikasi POS maupun referensi portofolio.

> **Catatan:** proyek ini sedang dalam pengembangan aktif. Dashboard saat ini menggunakan data contoh (mock), sedangkan autentikasi dan modul transaksi belum terhubung ke database.

## Preview

| Dashboard | Login |
| :---: | :---: |
| ![Dashboard JAGOSMASH POS](docs/screenshots/dashboard.png) | ![Login JAGOSMASH POS](docs/screenshots/login.png) |

## Cakupan Saat Ini

| Area | Status |
| :--- | :---: |
| Design system & komponen UI | ✅ Selesai |
| Layout aplikasi (sidebar + header) | ✅ Selesai |
| Halaman login (UI + validasi) | ✅ Selesai |
| Dashboard (statistik, grafik, stok menipis) | ✅ Selesai — data contoh |
| Skema database & seeder | ✅ Selesai |
| POS / checkout & invoice | 🚧 Dalam pengembangan |
| Produk & inventori | 🚧 Dalam pengembangan |
| Layanan stringing | 🚧 Dalam pengembangan |
| Pelanggan, supplier & pembelian | 🚧 Dalam pengembangan |
| Laporan & pengaturan | 🚧 Dalam pengembangan |
| Autentikasi & otorisasi berbasis role | 🚧 Dalam pengembangan |

## Fitur

- **Dashboard operasional** — ringkasan pendapatan, transaksi, produk terjual, pelanggan baru, grafik penjualan interaktif, produk terlaris, dan peringatan stok menipis.
- **Design system reusable** — Button, Badge, Card, Dialog, Input, Select, Table, StatCard, EmptyState, dan Skeleton dengan token warna yang konsisten.
- **Skema data menyeluruh** — 13 model Prisma yang mencakup user & role, katalog produk, inventori, pelanggan & membership, supplier, pembelian, transaksi, stringing, dan pengeluaran.
- **Seeder siap pakai** — kategori, brand, produk, user demo, pelanggan, dan supplier untuk memulai pengembangan dengan cepat.
- **Struktur App Router** — pemisahan route group `(auth)` dan `(dashboard)` serta komponen modular per domain.
- **Type-safe & linted** — TypeScript strict, ESLint, dan CI otomatis di GitHub Actions.

## Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI Runtime | [React 19](https://react.dev) |
| Bahasa | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Komponen | [Radix UI](https://www.radix-ui.com) + design system internal |
| Grafik | [Recharts 3](https://recharts.org) |
| Ikon | [Lucide](https://lucide.dev) |
| Form | [React Hook Form 7](https://react-hook-form.com) |
| ORM | [Prisma 5](https://www.prisma.io) |
| Database | SQLite (pengembangan) |
| Utilitas | `clsx`, `tailwind-merge`, `class-variance-authority`, `date-fns` |

## Struktur Proyek

```text
pos-jagosmash/
├─ prisma/
│  ├─ schema.prisma          # Skema database (13 model)
│  └─ seed.ts                # Data demo untuk pengembangan
├─ docs/
│  └─ screenshots/           # Preview aplikasi untuk README
├─ public/
│  └─ logo-jagosmash.jpg
├─ src/
│  ├─ app/
│  │  ├─ (auth)/
│  │  │  └─ login/page.tsx   # Halaman login
│  │  ├─ (dashboard)/
│  │  │  ├─ dashboard/page.tsx
│  │  │  └─ layout.tsx
│  │  ├─ globals.css         # Tailwind theme & design token
│  │  ├─ layout.tsx          # Root layout & metadata
│  │  └─ page.tsx            # Redirect ke /dashboard
│  ├─ components/
│  │  ├─ dashboard/          # Widget dashboard
│  │  ├─ layout/             # Sidebar, header, dashboard shell
│  │  └─ ui/                 # Design system reusable
│  └─ lib/
│     ├─ db.ts               # Prisma client singleton
│     └─ utils.ts            # Formatter & helper
├─ .env.example
├─ .nvmrc
├─ LICENSE
└─ README.md
```

## Memulai

### Prasyarat

- [Node.js](https://nodejs.org) **>= 20.9**
- npm **>= 10**
- Git

### Instalasi

```bash
# 1. Clone repositori
git clone https://github.com/NaufallJPEG/pos-jagosmash.git
cd pos-jagosmash

# 2. Install dependency (Prisma Client digenerate otomatis)
npm install

# 3. Siapkan environment
cp .env.example .env
# Windows (PowerShell):
# Copy-Item .env.example .env

# 4. Buat database & isi data demo
npx prisma db push
npm run db:seed

# 5. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Akun Demo

Data berikut dibuat oleh `npm run db:seed`. Password semua akun: **`password123`**.

| Role | Email |
| :--- | :--- |
| Owner | `owner@jagosmash.com` |
| Admin | `admin@jagosmash.com` |
| Kasir | `kasir@jagosmash.com` |
| Teknisi | `teknisi@jagosmash.com` |

> Login saat ini masih berupa UI dan belum memverifikasi kredensial ke database.

## Script

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Membuat & menjalankan migrasi |
| `npm run db:push` | Sinkronisasi schema ke database |
| `npm run db:seed` | Mengisi database dengan data demo |
| `npm run db:studio` | Membuka Prisma Studio |

## Model Data

| Domain | Model |
| :--- | :--- |
| User & akses | `User` |
| Katalog | `Category`, `Brand`, `Product` |
| Inventori | `StockMovement` |
| Pelanggan | `Customer` |
| Supplier & pembelian | `Supplier`, `Purchase`, `PurchaseItem` |
| Transaksi | `Transaction`, `TransactionItem` |
| Layanan | `StringingOrder` |
| Keuangan | `Expense` |

## Roadmap

- [x] Design system & layout aplikasi
- [x] Dashboard operasional
- [x] Skema database & seeder
- [ ] Autentikasi & otorisasi berbasis role
- [ ] POS checkout, pembayaran, dan invoice
- [ ] CRUD produk, kategori, brand & inventori
- [ ] Alur layanan stringing
- [ ] Pembelian & manajemen supplier
- [ ] Laporan penjualan, stok, dan laba
- [ ] Pengaturan toko & manajemen user

## Kontribusi

Kontribusi, saran, dan laporan bug sangat diterima. Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum membuka pull request.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

<div align="center">

Dibuat oleh [Naufall JPEG](https://github.com/NaufallJPEG)

**Gear Up. Smash Hard.**

</div>
