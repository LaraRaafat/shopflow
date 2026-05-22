# 🗄️ AMOON Database Setup Guide

## الطريقة 1: phpMyAdmin (سهلة) ✅

1. افتح Hostinger → **Databases** → **phpMyAdmin**
2. اختر database `u503309171_amounstore`
3. افتح tab **SQL** في الأعلى
4. انسخ كل الـ SQL من ملف `prisma/migration.sql`
5. اضغط **Execute** ✓

---

## الطريقة 2: Command Line (MySQL CLI)

```bash
mysql -h 127.0.0.1 -u u503309171_amounuser -p u503309171_amounstore < prisma/migration.sql
```

Enter password: `Amoun@25amoun`

---

## الطريقة 3: Seed Demo Data (اختياري)

بعد ما تشغل الـ SQL migration:

```bash
npm install ts-node typescript --save-dev
npx ts-node --compiler-options='{"module":"CommonJS"}' prisma/seed.ts
```

هيحط:
- Admin: `admin@amoon.eg` / `admin@amoon2024`
- Demo Trader: `trader@demo.eg` / `trader123`
- 3 Brands (Nike, Adidas, Puma)
- 6 Products جاهزة
- 4 Shipping Methods

---

## بعد ما تخلص:

```bash
npm run dev
```

تروح:
- English: `http://localhost:3000/en`
- Arabic: `http://localhost:3000/ar`
- Admin: Login with `admin@amoon.eg`
- Trader: Login with `trader@demo.eg`

