"use client";

import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  nameAr: string;
  brand: { name: string };
  sizes: string;
  displayPrice: number;
  basePriceEGP: number;
  pairsPerCarton: number;
  stockCartons: number;
  isAvailable: boolean;
}

interface ShippingMethod {
  id: string;
  name: string;
  nameAr: string;
  priceEGP: number;
  estimatedDays: string;
}

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  totalEGP: number;
  createdAt: string;
  items: {
    productName: string;
    brandName: string;
    cartonsQty: number;
  }[];
}

type View =
  | "products"
  | "orders"
  | "cart";

const TIER_COLORS: Record<
  string,
  {
    color: string;
    icon: string;
    label: string;
    discount: number;
  }
> = {
  SILVER: {
    color: "#A0A0A0",

    icon: "S",

    label: "Silver",

    discount: 0,
  },

  GOLD: {
    color: "#FFD700",

    icon: "G",

    label: "Gold",

    discount: 5,
  },

  PREMIUM: {
    color: "#CF1F27",

    icon: "P",

    label: "Premium",

    discount: 10,
  },
};

const STATUS_COLORS: Record<
  string,
  {
    bg: string;
    color: string;
  }
> = {
  PENDING: {
    bg: "rgba(255,165,0,0.1)",
    color: "#FFA500",
  },

  CONFIRMED: {
    bg: "rgba(0,180,255,0.1)",
    color: "#00B4FF",
  },

  PROCESSING: {
    bg: "rgba(150,0,255,0.1)",
    color: "#A050FF",
  },

  SHIPPED: {
    bg: "rgba(0,200,100,0.1)",
    color: "#00C864",
  },

  DELIVERED: {
    bg: "rgba(0,200,100,0.15)",
    color: "#00C864",
  },

  CANCELLED: {
    bg: "rgba(207,31,39,0.1)",
    color: "#CF1F27",
  },
};

export default function DashboardHome({
  locale = "en",
}: {
  locale?: string;
}) {
  const [view, setView] =
    useState<View>("products");

  const [products, setProducts] =
    useState<Product[]>([]);

  const [shipping, setShipping] =
    useState<ShippingMethod[]>(
      []
    );

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [cart, setCart] =
    useState<
      {
        product: Product;
        qty: number;
      }[]
    >([]);

  const [
    selectedShipping,
    setSelectedShipping,
  ] = useState("");

  const [
    shippingAddress,
    setShippingAddress,
  ] = useState({
    city: "",
    address: "",
    phone: "",
  });

  const [
    orderSuccess,
    setOrderSuccess,
  ] = useState("");

  const [submitting, setSubmitting] =
    useState(false);

 const [user, setUser] =
  useState<any>(null);

useEffect(() => {
  const userRaw =
    localStorage.getItem(
      "amoon_user"
    );

  if (userRaw) {
    setUser(
      JSON.parse(userRaw)
    );
  }
}, []);

const trader = user?.trader;

const tier =
  trader?.tier || "SILVER";

const tierInfo =
  TIER_COLORS[tier];

  useEffect(() => {
  if (user) {
    fetchData();
  }
}, [user]);

  async function fetchData() {
    setLoading(true);

    try {
      const [pRes, sRes] =
        await Promise.all([
          fetch(
            `/api/products?tier=${tier}`
          ),

          fetch("/api/shipping"),
        ]);

      if (pRes.ok)
        setProducts(
          await pRes.json()
        );

      if (sRes.ok) {
        const sm =
          await sRes.json();

        setShipping(sm);

        if (sm.length > 0)
          setSelectedShipping(
            sm[0].id
          );
      }

      if (trader?.id) {
        const oRes =
          await fetch(
            `/api/orders?traderId=${trader.id}`
          );

        if (oRes.ok)
          setOrders(
            await oRes.json()
          );
      }
    } catch {}

    setLoading(false);
  }

  const tabBtn = (
    v: View,
    label: string,
    count?: number
  ) => (
    <button
      onClick={() => setView(v)}
      style={{
        padding: "10px 18px",

        borderRadius: 12,

        fontSize: 14,

        fontWeight: 700,

        cursor: "pointer",

        border: "none",

        background:
          view === v
            ? "#CF1F27"
            : "#171717",

        color:
          view === v
            ? "white"
            : "rgba(255,255,255,0.72)",

        display: "flex",

        alignItems: "center",

        gap: 8,

        transition: "0.25s",
      }}
    >
      {label}

      {count !== undefined &&
        count > 0 && (
          <span
            style={{
              background:
                "rgba(255,255,255,0.16)",

              color: "white",

              borderRadius: 999,

              padding:
                "2px 8px",

              fontSize: 11,
            }}
          >
            {count}
          </span>
        )}
    </button>
  );

  return (
    <div
      style={{
        maxWidth: 1200,

        padding: "24px",
      }}
    >
     {/* Welcome */}
<div
  style={{
    background:
      "linear-gradient(135deg, #111111 0%, #1A1A1A 100%)",

    border:
      "1px solid rgba(255,255,255,0.06)",

    borderRadius: 24,

    padding: "28px 32px",

    display: "flex",

    alignItems: "center",

    justifyContent:
      "space-between",

    marginBottom: 28,

    boxShadow:
      "0 10px 40px rgba(0,0,0,0.18)",

    flexWrap: "wrap",

    gap: 20,

    direction:
      locale === "ar"
        ? "rtl"
        : "ltr",
  }}
>
  {/* LEFT */}
  <div
    style={{
      textAlign:
        locale === "ar"
          ? "right"
          : "left",
    }}
  >
    <h1
  suppressHydrationWarning
  style={{
    fontSize: 28,

    fontWeight: 800,

    marginBottom: 10,

    color: "white",

    letterSpacing:
      "-0.03em",

    lineHeight: 1.2,
  }}
>
  {locale === "ar"
    ? `مرحبًا ${
        trader?.fullName || ""
      }`
    : `Welcome back${
        trader?.fullName
          ? `, ${trader.fullName}`
          : ""
      }`}
</h1>

    <p
      style={{
        color:
          "rgba(255,255,255,0.6)",

        fontSize: 14,

        lineHeight: 1.8,

        maxWidth: 460,
      }}
    >
      {locale === "ar"
        ? "تصفح أسعار الجملة الحصرية وقم بإدارة طلباتك بسهولة من لوحة التحكم."
        : "Browse exclusive wholesale pricing and manage your orders easily from your dashboard."}
    </p>
  </div>

  {/* RIGHT */}
  <div
    style={{
      textAlign:
        locale === "ar"
          ? "left"
          : "right",
    }}
  >
    <div
      style={{
        display: "flex",

        alignItems:
          "center",

        gap: 10,

        justifyContent:
          locale === "ar"
            ? "flex-start"
            : "flex-end",

        marginBottom: 8,
      }}
    >
      <div
        style={{
          width: 38,

          height: 38,

          borderRadius: 12,

          background:
            `${tierInfo.color}20`,

          border:
            `1px solid ${tierInfo.color}30`,

          display: "flex",

          alignItems:
            "center",

          justifyContent:
            "center",

          color:
            tierInfo.color,

          fontWeight: 800,

          fontSize: 15,
        }}
      >
        {tierInfo.icon}
      </div>

      <span
        style={{
          color:
            tierInfo.color,

          fontWeight: 800,

          fontSize: 17,
        }}
      >
        {locale === "ar"
          ? tier === "SILVER"
            ? "فضي"
            : tier === "GOLD"
            ? "ذهبي"
            : "بريميوم"
          : tierInfo.label}
      </span>

      {tierInfo.discount >
        0 && (
        <span
          style={{
            background:
              `${tierInfo.color}15`,

            color:
              tierInfo.color,

            border:
              `1px solid ${tierInfo.color}30`,

            padding:
              "4px 10px",

            borderRadius: 999,

            fontSize: 12,

            fontWeight: 700,
          }}
        >
          -
          {
            tierInfo.discount
          }
          %
        </span>
      )}
    </div>

    <div
      style={{
        fontSize: 13,

        color:
          "rgba(255,255,255,0.45)",
      }}
    >
      {trader?.businessName}
    </div>
  </div>
</div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",

          gap: 10,

          marginBottom: 28,
        }}
      >
       {tabBtn(
  "products",
  locale === "ar"
    ? "المنتجات"
    : "Products"
)}

{tabBtn(
  "orders",
  locale === "ar"
    ? "الطلبات"
    : "Orders",
  orders.length
)}

{tabBtn(
  "cart",
  locale === "ar"
    ? "السلة"
    : "Cart",
  cart.length
)}
      </div>
    </div>
  );
}