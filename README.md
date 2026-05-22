# 🥿 AMOON — Wholesale Footwear Platform

> Next.js 15 · Prisma ORM · MySQL · next-intl (EN/AR) · TypeScript

---

## 📁 Project Structure

```
amoon/
├── app/
│   ├── layout.tsx               Root layout (grain texture, fonts)
│   ├── page.tsx                 Home page
│   ├── globals.css              Brand CSS variables (#CF1F27)
│   ├── dashboard/
│   │   ├── layout.tsx           Trader dashboard layout (sidebar + header)
│   │   └── page.tsx             Products, cart, orders
│   ├── admin/
│   │   ├── layout.tsx           Admin layout
│   │   └── page.tsx             Overview, traders, orders, shipping
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts
│       │   └── register/route.ts
│       ├── products/route.ts    GET products (tier-based pricing)
│       ├── orders/route.ts      GET + POST trader orders
│       ├── shipping/route.ts    GET active shipping methods
│       └── admin/
│           ├── orders/
│           │   ├── route.ts     GET all + POST admin-created orders
│           │   └── [id]/route.ts PATCH (status, isAvailable toggle)
│           ├── shipping/
│           │   ├── route.ts     GET all + POST new method
│           │   └── [id]/route.ts PATCH + DELETE
│           └── traders/
│               ├── route.ts     GET all traders
│               └── [id]/route.ts PATCH (status, tier)
├── components/
│   ├── home/                    Landing page sections
│   ├── auth/                    AuthModal (login + register)
│   ├── dashboard/               Trader + Admin dashboards
│   └── ui/                      LanguageSwitcher, TierBadge
├── lib/
│   ├── prisma.ts                Prisma singleton
│   └── tiers.ts                 Tier configs + helpers
├── prisma/
│   ├── schema.prisma            Full MySQL schema
│   ├── seed.ts                  Seed admin, demo trader, products
│   └── migration.sql            Raw SQL for manual DB setup
├── messages/
│   ├── en.json                  English translations
│   └── ar.json                  Arabic translations
├── middleware.ts                next-intl locale routing
└── i18n.ts                      next-intl config
```

---

## 🚀 Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure database
Edit `.env`:
```env
DATABASE_URL="mysql://u503309171_amounuser:YOUR_PASSWORD@YOUR_HOST:3306/YOUR_DB"
NEXTAUTH_SECRET="your-random-secret"
NEXTAUTH_URL="https://yourdomain.com"
```

### 3. Run database migration

**Option A — Prisma (recommended):**
```bash
npx prisma db push
npx prisma db seed
```

**Option B — Manual SQL:**
Run `prisma/migration.sql` in your Hostinger phpMyAdmin or MySQL client.

### 4. Run development server
```bash
npm run dev
```

---

## 👥 Trader Tiers

| Tier    | Discount | Min Order   | Color    |
|---------|----------|-------------|----------|
| 🥈 Silver  | 0%    | —           | #A0A0A0  |
| 🥇 Gold    | 5%    | 10,000 EGP  | #FFD700  |
| 👑 Premium | 10%   | 50,000 EGP  | #CF1F27  |

Admins can upgrade trader tiers from the **Traders** tab in admin dashboard.

---

## 🔑 Default Credentials (after seed)

| Role  | Email              | Password        |
|-------|--------------------|-----------------|
| Admin | admin@amoon.eg     | admin@amoon2024 |
| Trader| trader@demo.eg     | trader123       |

---

## 🌐 i18n — Language Switching

- Default language: **English** (`/`)
- Arabic: prefix `/ar` (`/ar/dashboard`, `/ar/admin`)
- Toggle button in Navbar and Dashboard sidebar
- All UI strings in `messages/en.json` and `messages/ar.json`

---

## 🚚 Shipping Methods

Managed entirely from Admin → Shipping tab:
- Add new method (name EN/AR, price, estimated days)
- Enable / Disable existing methods
- Delete methods
- Traders see only **active** methods at checkout

---

## 📦 Order Flow

1. Trader registers → status: `PENDING`
2. Admin approves → status: `APPROVED` → trader can login
3. Trader browses products, adds to cart, selects shipping
4. Trader places order → `PENDING`
5. Admin sees order in Orders tab → changes status, toggles availability
6. Admin can also **create orders** on behalf of traders

---

## 🎨 Brand Colors

```css
--amoon-red:      #CF1F27   /* Primary */
--amoon-red-dark: #A01820   /* Hover */
--amoon-black:    #080808   /* Background */
--amoon-card:     #161616   /* Cards */
--amoon-gold:     #FFB800   /* Gold tier */
```
