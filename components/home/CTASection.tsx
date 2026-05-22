"use client";

import { useState } from "react";
import AuthModal from "@/components/auth/AuthModal";

export default function CTASection({
  locale = "en",
}: {
  locale?: string;
}) {
  const [authMode, setAuthMode] =
    useState<
      "login" | "register" | null
    >(null);

  const isAr = locale === "ar";

  return (
    <>
      <section
        style={{
          position: "relative",
          minHeight: "92vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          background: "#080808",
        }}
      >
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right,rgba(0,0,0,0.62),rgba(0,0,0,0.18))",
          }}
        />

        {/* Red Glow */}
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "rgba(206,32,39,0.28)",
            filter: "blur(140px)",
            right: -180,
            top: -180,
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",

            padding: isAr
              ? "180px 80px 120px"
              : "120px 80px",

            display: "flex",

            justifyContent:
              "flex-start",
          }}
        >
          <div
            style={{
              maxWidth: 620,

              textAlign: isAr
                ? "right"
                : "left",

              direction: isAr
                ? "rtl"
                : "ltr",
            }}
          >
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",

                alignItems:
                  "center",

                gap: 10,

                padding:
                  "12px 24px",

                borderRadius: 999,

                background:
                  "rgba(255,255,255,0.08)",

                border:
                  "1px solid rgba(255,255,255,0.08)",

                color: "white",

                backdropFilter:
                  "blur(10px)",

                marginBottom: 32,

                fontSize: 14,

                fontWeight: 700,

                letterSpacing:
                  "0.08em",
              }}
            >
             {isAr
  ? "منصة أمون للجملة"
  : "AMOON WHOLESALE"}
            </div>

            {/* Headline */}
            <h2
              className="font-display"
              style={{
                fontSize: isAr
                  ? "clamp(52px,6vw,92px)"
                  : "clamp(56px,7vw,120px)",

                lineHeight: 0.92,

                color: "white",

                marginBottom: 28,

                fontWeight: 900,

                letterSpacing:
                  "-0.05em",

                maxWidth: isAr
                  ? 500
                  : 620,
              }}
            >
              {isAr ? (
                <>
                  ابدأ
                  <br />
                  تجارة
                  <br />
                  الأحذية
                </>
              ) : (
                <>
                  START
                  <br />
                  YOUR
                  <br />
                  BUSINESS
                </>
              )}
            </h2>

            {/* Subtitle */}
            <p
              style={{
                color:
                  "rgba(255,255,255,0.72)",

                fontSize: 18,

                lineHeight: 1.9,

                maxWidth: 560,

                marginBottom: 48,
              }}
            >
              {isAr
                ? "منصة احترافية لتجارة الأحذية بالجملة مع أسرع شحن وأفضل أسعار للتجار."
                : "Premium wholesale footwear marketplace with fast delivery and exclusive trader pricing."}
            </p>

            {/* Buttons */}
            <div
              style={{
                display: "flex",

                gap: 18,

                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() =>
                  setAuthMode(
                    "register"
                  )
                }
                style={{
                  border: "none",

                  background:
                    "#CE2027",

                  color: "white",

                  padding:
                    "18px 40px",

                  borderRadius: 18,

                  fontSize: 16,

                  fontWeight: 700,

                  cursor: "pointer",

                  boxShadow:
                    "0 12px 40px rgba(206,32,39,0.45)",

                  transition:
                    "0.3s",
                }}
              >
                {isAr
                  ? "ابدأ الآن"
                  : "Get Started"}
              </button>

              <button
                onClick={() =>
                  setAuthMode(
                    "login"
                  )
                }
                style={{
                  border:
                    "1px solid rgba(255,255,255,0.12)",

                  background:
                    "rgba(255,255,255,0.06)",

                  backdropFilter:
                    "blur(12px)",

                  color: "white",

                  padding:
                    "18px 40px",

                  borderRadius: 18,

                  fontSize: 16,

                  fontWeight: 700,

                  cursor: "pointer",
                }}
              >
                {isAr
                  ? "تسجيل الدخول"
                  : "Sign In"}
                  {isAr
  ? " منصة أمون للجملة"
  : " AMOON WHOLESALE"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() =>
            setAuthMode(null)
          }
          onSwitch={(m) =>
            setAuthMode(m)
          }
          locale={locale}
        />
      )}
    </>
  );
}