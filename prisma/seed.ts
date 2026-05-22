import { PrismaClient, TraderTier, TraderStatus, UserRole, ProductStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Amoon database...");

  // ── Tier Configs ────────────────────────────────────────────────────────────
  await prisma.tierConfig.upsert({
    where: { tier: TraderTier.SILVER },
    update: {},
    create: {
      tier: TraderTier.SILVER,
      label: "Silver",
      discountPct: 0,
      minOrderAmount: 0,
      color: "#A0A0A0",
      benefits: JSON.stringify([
        "Access to all products",
        "Standard wholesale prices",
        "Email support",
      ]),
    },
  });
  await prisma.tierConfig.upsert({
    where: { tier: TraderTier.GOLD },
    update: {},
    create: {
      tier: TraderTier.GOLD,
      label: "Gold",
      discountPct: 5,
      minOrderAmount: 10000,
      color: "#FFD700",
      benefits: JSON.stringify([
        "5% discount on all orders",
        "Priority shipping",
        "Early access to new products",
        "Dedicated account manager",
      ]),
    },
  });
  await prisma.tierConfig.upsert({
    where: { tier: TraderTier.PREMIUM },
    update: {},
    create: {
      tier: TraderTier.PREMIUM,
      label: "Premium",
      discountPct: 10,
      minOrderAmount: 50000,
      color: "#CF1F27",
      benefits: JSON.stringify([
        "10% discount on all orders",
        "Free shipping on orders above 5,000 EGP",
        "Exclusive limited editions",
        "Dedicated sales rep",
        "Net-30 payment terms",
      ]),
    },
  });

  // ── Admin User ───────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash("admin@amoon2024", 10);
  await prisma.user.upsert({
    where: { email: "admin@amoon.eg" },
    update: {},
    create: {
      email: "admin@amoon.eg",
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
    },
  });

  // ── Demo Trader ──────────────────────────────────────────────────────────────
  const traderPassword = await bcrypt.hash("trader123", 10);
  const traderUser = await prisma.user.upsert({
    where: { email: "trader@demo.eg" },
    update: {},
    create: {
      email: "trader@demo.eg",
      passwordHash: traderPassword,
      role: UserRole.TRADER,
    },
  });
  await prisma.trader.upsert({
    where: { userId: traderUser.id },
    update: {},
    create: {
      userId: traderUser.id,
      fullName: "محمد أحمد",
      businessName: "محل أحمد للأحذية",
      phone: "01012345678",
      city: "Cairo",
      tier: TraderTier.GOLD,
      status: TraderStatus.APPROVED,
    },
  });

  // ── Brands ───────────────────────────────────────────────────────────────────
  const brands = [
    { name: "Nike", slug: "nike" },
    { name: "Adidas", slug: "adidas" },
    { name: "Puma", slug: "puma" },
    { name: "New Balance", slug: "new-balance" },
    { name: "Reebok", slug: "reebok" },
    { name: "Timberland", slug: "timberland" },
  ];

  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: {},
      create: brand,
    });
  }

  const nikeBrand = await prisma.brand.findUnique({ where: { slug: "nike" } });
  const adidasBrand = await prisma.brand.findUnique({ where: { slug: "adidas" } });
  const pumaBrand = await prisma.brand.findUnique({ where: { slug: "puma" } });

  // ── Products ─────────────────────────────────────────────────────────────────
  const products = [
    {
      brandId: nikeBrand!.id,
      name: "Air Max 270",
      nameAr: "اير ماكس 270",
      model: "AM270",
      sku: "NK-AM270-001",
      sizes: JSON.stringify(["38","39","40","41","42","43","44","45","46"]),
      basePriceEGP: 950,
      silverPrice: 950,
      goldPrice: 902.5,
      premiumPrice: 855,
      pairsPerCarton: 12,
      stockCartons: 120,
    },
    {
      brandId: adidasBrand!.id,
      name: "Ultraboost 22",
      nameAr: "الترا بوست 22",
      model: "UB22",
      sku: "AD-UB22-001",
      sizes: JSON.stringify(["38","39","40","41","42","43","44","45"]),
      basePriceEGP: 1050,
      silverPrice: 1050,
      goldPrice: 997.5,
      premiumPrice: 945,
      pairsPerCarton: 12,
      stockCartons: 85,
    },
    {
      brandId: pumaBrand!.id,
      name: "RS-X3",
      nameAr: "ار اس اكس 3",
      model: "RSX3",
      sku: "PU-RSX3-001",
      sizes: JSON.stringify(["39","40","41","42","43","44"]),
      basePriceEGP: 720,
      silverPrice: 720,
      goldPrice: 684,
      premiumPrice: 648,
      pairsPerCarton: 12,
      stockCartons: 200,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    });
  }

  // ── Shipping Methods ──────────────────────────────────────────────────────────
  const shippingMethods = [
    { name: "Standard Delivery", nameAr: "شحن عادي", priceEGP: 50, estimatedDays: "5-7 أيام" },
    { name: "Express Delivery", nameAr: "شحن سريع", priceEGP: 120, estimatedDays: "2-3 أيام" },
    { name: "Same Day Cairo", nameAr: "توصيل يوم نفسه - القاهرة", priceEGP: 200, estimatedDays: "نفس اليوم" },
    { name: "Pickup from Warehouse", nameAr: "استلام من المخزن", priceEGP: 0, estimatedDays: "فوري" },
  ];

  for (const method of shippingMethods) {
    const existing = await prisma.shippingMethod.findFirst({ where: { name: method.name } });
    if (!existing) {
      await prisma.shippingMethod.create({ data: method });
    }
  }

  console.log("✅ Seed complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
