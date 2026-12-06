import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Seeding database...");

  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "racket" },
      update: {},
      create: { name: "Raket", slug: "racket", description: "Raket badminton" },
    }),
    prisma.category.upsert({
      where: { slug: "shuttlecock" },
      update: {},
      create: { name: "Shuttlecock", slug: "shuttlecock" },
    }),
    prisma.category.upsert({
      where: { slug: "shoes" },
      update: {},
      create: { name: "Sepatu", slug: "shoes", description: "Sepatu badminton" },
    }),
    prisma.category.upsert({
      where: { slug: "apparel" },
      update: {},
      create: { name: "Pakaian", slug: "apparel", description: "Jersey & celana olahraga" },
    }),
    prisma.category.upsert({
      where: { slug: "string" },
      update: {},
      create: { name: "Senar", slug: "string", description: "Senar raket" },
    }),
    prisma.category.upsert({
      where: { slug: "accessories" },
      update: {},
      create: { name: "Aksesori", slug: "accessories", description: "Grip, overgrip, wristband, dll." },
    }),
  ]);

  // Brands
  const brands = await Promise.all([
    prisma.brand.upsert({ where: { slug: "yonex" }, update: {}, create: { name: "Yonex", slug: "yonex" } }),
    prisma.brand.upsert({ where: { slug: "victor" }, update: {}, create: { name: "Victor", slug: "victor" } }),
    prisma.brand.upsert({ where: { slug: "li-ning" }, update: {}, create: { name: "Li-Ning", slug: "li-ning" } }),
    prisma.brand.upsert({ where: { slug: "aerosensa" }, update: {}, create: { name: "Aerosensa", slug: "aerosensa" } }),
    prisma.brand.upsert({ where: { slug: "flypower" }, update: {}, create: { name: "Flypower", slug: "flypower" } }),
  ]);

  const [catRacket, catShuttlecock, catShoes, , catString, catAcc] = categories;
  const [yonex, victor, , aerosensa] = brands;

  // Products
  await Promise.all([
    prisma.product.upsert({
      where: { sku: "RAK-00001" },
      update: {},
      create: {
        name: "Yonex Astrox 100 ZZ",
        sku: "RAK-00001",
        barcode: "4907054185543",
        categoryId: catRacket.id,
        brandId: yonex.id,
        costPrice: 2500000,
        sellingPrice: 2999000,
        currentStock: 5,
        minimumStock: 3,
        weight: "4U",
        gripSize: "G5",
        balance: "Head Heavy",
        flexibility: "Extra Stiff",
        maxTension: "28 lbs",
        model: "Astrox",
        series: "100 ZZ",
      },
    }),
    prisma.product.upsert({
      where: { sku: "RAK-00002" },
      update: {},
      create: {
        name: "Victor Thruster K Falcon",
        sku: "RAK-00002",
        categoryId: catRacket.id,
        brandId: victor.id,
        costPrice: 1800000,
        sellingPrice: 2199000,
        currentStock: 8,
        minimumStock: 3,
        weight: "4U",
        gripSize: "G5",
        balance: "Head Heavy",
        flexibility: "Extra Stiff",
        maxTension: "27 lbs",
      },
    }),
    prisma.product.upsert({
      where: { sku: "SHU-00001" },
      update: {},
      create: {
        name: "Aerosensa 50",
        sku: "SHU-00001",
        categoryId: catShuttlecock.id,
        brandId: aerosensa.id,
        costPrice: 180000,
        sellingPrice: 250000,
        currentStock: 35,
        minimumStock: 20,
      },
    }),
    prisma.product.upsert({
      where: { sku: "SHO-00001" },
      update: {},
      create: {
        name: "Yonex Power Cushion 65Z",
        sku: "SHO-00001",
        categoryId: catShoes.id,
        brandId: yonex.id,
        costPrice: 900000,
        sellingPrice: 1050000,
        currentStock: 12,
        minimumStock: 5,
      },
    }),
    prisma.product.upsert({
      where: { sku: "STR-00001" },
      update: {},
      create: {
        name: "Yonex BG80",
        sku: "STR-00001",
        categoryId: catString.id,
        brandId: yonex.id,
        costPrice: 80000,
        sellingPrice: 120000,
        currentStock: 4,
        minimumStock: 10,
      },
    }),
    prisma.product.upsert({
      where: { sku: "STR-00002" },
      update: {},
      create: {
        name: "Yonex BG66 Ultimax",
        sku: "STR-00002",
        categoryId: catString.id,
        brandId: yonex.id,
        costPrice: 70000,
        sellingPrice: 100000,
        currentStock: 4,
        minimumStock: 10,
      },
    }),
    prisma.product.upsert({
      where: { sku: "ACC-00001" },
      update: {},
      create: {
        name: "Yonex AC102EX Overgrip",
        sku: "ACC-00001",
        categoryId: catAcc.id,
        brandId: yonex.id,
        costPrice: 15000,
        sellingPrice: 25000,
        currentStock: 50,
        minimumStock: 20,
      },
    }),
  ]);

  // Users
  const hashedPassword = await bcrypt.hash("password123", 10);

  await Promise.all([
    prisma.user.upsert({
      where: { email: "owner@jagosmash.com" },
      update: {},
      create: {
        name: "Pemilik Toko",
        email: "owner@jagosmash.com",
        password: hashedPassword,
        role: "OWNER",
      },
    }),
    prisma.user.upsert({
      where: { email: "admin@jagosmash.com" },
      update: {},
      create: {
        name: "Admin Toko",
        email: "admin@jagosmash.com",
        password: hashedPassword,
        role: "ADMIN",
      },
    }),
    prisma.user.upsert({
      where: { email: "kasir@jagosmash.com" },
      update: {},
      create: {
        name: "Kasir Utama",
        email: "kasir@jagosmash.com",
        password: hashedPassword,
        role: "CASHIER",
      },
    }),
    prisma.user.upsert({
      where: { email: "teknisi@jagosmash.com" },
      update: {},
      create: {
        name: "Teknisi Stringing",
        email: "teknisi@jagosmash.com",
        password: hashedPassword,
        role: "TECHNICIAN",
      },
    }),
  ]);

  // Customers
  await Promise.all([
    prisma.customer.upsert({
      where: { phone: "081234567890" },
      update: {},
      create: {
        name: "Budi Santoso",
        phone: "081234567890",
        email: "budi@example.com",
        membership: "GOLD",
      },
    }),
    prisma.customer.upsert({
      where: { phone: "087654321098" },
      update: {},
      create: {
        name: "Siti Rahayu",
        phone: "087654321098",
        email: "siti@example.com",
        membership: "SILVER",
      },
    }),
    prisma.customer.upsert({
      where: { phone: "085555555555" },
      update: {},
      create: {
        name: "Ahmad Fauzi",
        phone: "085555555555",
        membership: "REGULAR",
      },
    }),
  ]);

  // Supplier
  await prisma.supplier.upsert({
    where: { id: "supplier-1" },
    update: {},
    create: {
      id: "supplier-1",
      name: "PT Yonex Indonesia",
      contactPerson: "Pak Hendra",
      phone: "02155551234",
      email: "sales@yonex.co.id",
      address: "Jakarta Pusat",
    },
  });

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
