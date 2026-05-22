"use client";
import Link from "next/link";
import {
  usePathname,
  useRouter,
} from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  User,
  Truck,
  Users,
  Globe,
  LogOut,
} from "lucide-react";
interface Props {
  role: "user" | "admin";
  locale?: string;
}
export default function DashboardSidebar({
  role,
  locale = "en",
}: Props) {
  const pathname =
    usePathname();
  const router =
    useRouter();
  const base =
    locale === "ar"
      ? "/ar"
      : "/en";
  const userLinks = [
    {
      icon: LayoutDashboard,
      label:
        role === "admin"
          ? "Dashboard"
          : "Home",
      labelAr: "الرئيسية",
      href: `${base}/${role === "admin" ? "admin" : "dashboard"}`,
    },
    {
      icon: Package,
      label: "Products",
      labelAr: "المنتجات",
      href: `${base}/dashboard`,
    },
    {
      icon: ShoppingCart,
      label: "My Orders",
      labelAr: "طلباتي",
      href: `${base}/dashboard`,
    },
    {
      icon: User,
      label: "Profile",
      labelAr: "حسابي",
      href: `${base}/dashboard`,
    },
  ];
  const adminLinks = [
    {
      icon: LayoutDashboard,
      label: "Overview",
      labelAr: "نظرة عامة",
      href: `${base}/admin`,
    },
    {
      icon: Users,
      label: "Traders",
      labelAr: "التجار",
      href: `${base}/admin`,
    },
    {
      icon: ShoppingCart,
      label: "Orders",
      labelAr: "الطلبات",
      href: `${base}/admin`,
    },
    {
      icon: Truck,
      label: "Shipping",
      labelAr: "الشحن",
      href: `${base}/admin`,
    },
  ];
  const links =
    role === "admin"
      ? adminLinks
      : userLinks;
  function handleLogout() {
    const confirmLogout =
      window.confirm(
        locale === "ar"
          ? "هل تريد تسجيل الخروج؟"
          : "Are you sure you want to sign out?"
      );
    if (!confirmLogout)
      return;
    localStorage.removeItem(
      "amoon_user"
    );
    router.push(base);
  }
  return (
    <aside
      style={{
        width: 270,
        background:
          "#0B0B0B",
        borderRight:
          "1px solid rgba(255,255,255,0.06)",
        padding:
          "24px 18px",
        display: "flex",
        flexDirection:
          "column",
        gap: 6,
        minHeight: "100vh",
        flexShrink: 0,
        position:
          "sticky",
        top: 0,
        backdropFilter:
          "blur(18px)",
      }}
    >
      {/* LOGO */}
      <Link
        href={`${base}`}
        style={{
          display: "flex",
          alignItems:
            "center",
          gap: 14,
          marginBottom: 36,
          textDecoration:
            "none",
          padding:
            "14px 14px",
          borderRadius: 22,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
          border:
            "1px solid rgba(255,255,255,0.06)",
          justifyContent:
            "center",
        }}
      >
        <img
          src="/logo.png"
          alt="AMOON"
          style={{
            width: 150,
            height: "auto",
            objectFit:
              "contain",
          }}
        />
        {role === "admin" && (
          <span
            style={{
              position:
                "absolute",
              top: 12,
              right: 12,
              background:
                "rgba(207,31,39,0.16)",
              color:
                "#CF1F27",
              border:
                "1px solid rgba(207,31,39,0.22)",
              padding:
                "5px 9px",
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            ADMIN
          </span>
        )}
      </Link>
      {/* NAVIGATION */}
      <nav
        style={{
          flex: 1,
          display: "flex",
          flexDirection:
            "column",
          gap: 8,
        }}
      >
        {links.map(
          (link, i) => {
            const isActive =
              pathname ===
              link.href;
            return (
              <Link
                key={i}
                href={link.href}
                style={{
                  display: "flex",
                  alignItems:
                    "center",
                  gap: 14,
                  padding:
                    "15px 16px",
                  borderRadius: 18,
                  textDecoration:
                    "none",
                  color: isActive
                    ? "white"
                    : "rgba(255,255,255,0.68)",
                  background:
                    isActive
                      ? "linear-gradient(135deg, rgba(207,31,39,0.22), rgba(207,31,39,0.08))"
                      : "transparent",
                  border: isActive
                    ? "1px solid rgba(207,31,39,0.22)"
                    : "1px solid transparent",
                  transition:
                    "0.25s",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                <link.icon
                  size={18}
                />
                <span>
                  {locale ===
                  "ar"
                    ? link.labelAr
                    : link.label}
                </span>
              </Link>
            );
          }
        )}
      </nav>
      {/* BOTTOM */}
      <div
        style={{
          paddingTop: 18,
          borderTop:
            "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          flexDirection:
            "column",
          gap: 8,
        }}
      >
        {/* LANGUAGE */}
        <Link
          href={
            locale === "ar"
              ? pathname.replace(
                  "/ar/",
                  "/en/"
                )
              : pathname.replace(
                  "/en/",
                  "/ar/"
                )
          }
          style={{
            display: "flex",
            alignItems:
              "center",
            gap: 14,
            padding:
              "14px 16px",
            borderRadius: 16,
            textDecoration:
              "none",
            color:
              "rgba(255,255,255,0.68)",
            transition:
              "0.25s",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          <Globe size={18} />
          <span>
            {locale === "ar"
              ? "English"
              : "عربي"}
          </span>
        </Link>
        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          style={{
            display: "flex",
            alignItems:
              "center",
            gap: 14,
            padding:
              "14px 16px",
            borderRadius: 16,
            color:
              "rgba(255,255,255,0.68)",
            transition:
              "0.25s",
            fontWeight: 600,
            fontSize: 14,
            background:
              "transparent",
            border: "none",
            cursor: "pointer",
            width: "100%",
          }}
        >
          <LogOut size={18} />
          <span>
            {locale === "ar"
              ? "تسجيل الخروج"
              : "Sign Out"}
          </span>
        </button>
      </div>
    </aside>
  );
}