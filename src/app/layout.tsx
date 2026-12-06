import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "JAGOSMASH POS — Sport Shop Management",
    template: "%s | JAGOSMASH POS",
  },
  description:
    "Sistem point-of-sale dan manajemen toko perlengkapan bulu tangkis: penjualan, inventori, layanan stringing, pelanggan, dan laporan.",
  applicationName: "JAGOSMASH POS",
  authors: [{ name: "Naufall JPEG", url: "https://github.com/NaufallJPEG" }],
  keywords: [
    "POS",
    "point of sale",
    "manajemen toko",
    "badminton",
    "inventori",
    "stringing",
    "Next.js",
    "Prisma",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
