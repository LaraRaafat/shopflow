# 🚀 AMOON — Quick Start Guide

## 1. Extract & Install

```bash
unzip amoon-full.zip
cd amoon
npm install
```

## 2. Database Setup ⚠️ IMPORTANT

### Option A: Using phpMyAdmin (Easiest)

1. Go to **Hostinger Control Panel** → **Databases** → **phpMyAdmin**
2. Select database: `u503309171_amounstore`
3. Click **SQL** tab
4. Copy entire contents of `prisma/migration.sql`
5. Paste and click **Execute**

### Option B: Using MySQL Command

```bash
mysql -h 127.0.0.1 -u u503309171_amounuser -p u503309171_amounstore < prisma/migration.sql
# Password: Amoun@25amoun
```

### Option C: Manual (If above fails)

Copy the SQL from `prisma/migration.sql` and run on your MySQL client.

---

## 3. Start Development Server

```bash
npm run dev
```

Open browser:
- 🌐 **Home (EN)**: http://localhost:3000/en
- 🌐 **Home (AR)**: http://localhost:3000/ar

---

## 4. Login Credentials (After Seed)

| Role   | Email                | Password        |
|--------|----------------------|-----------------|
| 👑 Admin  | `admin@amoon.eg`     | `admin@amoon2024` |
| 👤 Trader | `trader@demo.eg`     | `trader123`     |

---

## 5. (Optional) Seed Demo Data

After database schema is created:

```bash
npx ts-node --compiler-options='{"module":"CommonJS"}' prisma/seed.ts
```

This adds:
- Admin + 3 Demo Traders
- 3 Brands (Nike, Adidas, Puma)
- 6 Sample Products
- 4 Shipping Methods
- All Tier Configs

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `.env` | Database credentials (already set) |
| `prisma/schema.prisma` | Database schema definition |
| `prisma/migration.sql` | SQL to create all tables |
| `messages/en.json` | English translations |
| `messages/ar.json` | Arabic translations |

---

## 🎨 Color Theme

- Primary Red: `#CF1F27`
- Background: `#080808`
- Cards: `#161616`

---

## 🐛 Troubleshooting

### Error: Can't reach database
- Check `.env` DATABASE_URL is correct
- Verify database user exists in Hostinger
- Run migration SQL in phpMyAdmin

### Pages show 404
- Make sure you access `/en/` or `/ar/` paths
- Root `/` auto-redirects to `/en`

### Login not working
- First, run migration SQL
- Then seed demo data with: `npx ts-node --compiler-options='{"module":"CommonJS"}' prisma/seed.ts`
- Check browser console for errors

---

## 📞 Support

All API endpoints are documented in `app/api/` folder.
Check component files for UI structure.

