"use client";

import {
  Bell,
  User,
} from "lucide-react";

interface Props {
  role: "user" | "admin";
  locale?: string;
}

export default function DashboardHeader({
  role,
  locale = "en",
}: Props) {
  return (
    <header
      style={{
        height: 72,

        background:
          "rgba(255,255,255,0.75)",

        backdropFilter:
          "blur(14px)",

        borderBottom:
          "1px solid rgba(0,0,0,0.06)",

        padding: "0 32px",

        display: "flex",

        alignItems: "center",

        justifyContent:
          "space-between",

        flexShrink: 0,
      }}
    >
      {/* LEFT */}
      <div
        style={{
          fontSize: 15,

          color:
            "var(--amoon-text)",

          fontWeight: 700,
        }}
      >
        {locale === "ar"
          ? role === "admin"
            ? "لوحة الإدارة"
            : "مرحبًا بعودتك"
          : role === "admin"
          ? "Admin Dashboard"
          : "Welcome back"}
      </div>

      {/* RIGHT */}
      <div
        style={{
          display: "flex",

          alignItems:
            "center",

          gap: 14,
        }}
      >
        {/* Notifications */}
        <button
          style={{
            width: 42,

            height: 42,

            background:
              "white",

            border:
              "1px solid rgba(0,0,0,0.06)",

            borderRadius: 14,

            display: "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            cursor: "pointer",

            transition:
              "0.25s",

            boxShadow:
              "0 4px 14px rgba(0,0,0,0.04)",
          }}
        >
          <Bell
            size={18}
            color="#111"
          />
        </button>

        {/* Profile */}
        <button
          style={{
            width: 42,

            height: 42,

            background:
              role === "admin"
                ? "#CF1F27"
                : "#111111",

            border: "none",

            borderRadius:
              "50%",

            display: "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            cursor: "pointer",

            color: "white",

            boxShadow:
              "0 8px 20px rgba(0,0,0,0.12)",
          }}
        >
          <User size={18} />
        </button>
      </div>
    </header>
  );
}