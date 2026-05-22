"use client";

import {
  UserPlus,
  BadgeCheck,
  ShoppingBag,
} from "lucide-react";

const steps = [
  {
    number: "01",

    titleEn: "Register",

    titleAr: "إنشاء الحساب",

    textEn:
      "Create your trader account in less than a minute.",

    textAr:
      "أنشئ حساب التاجر الخاص بك خلال أقل من دقيقة.",

    icon: UserPlus,
  },

  {
    number: "02",

    titleEn: "Get Approved",

    titleAr: "تأكيد الحساب",

    textEn:
      "Our team reviews and approves your business account.",

    textAr:
      "يقوم فريقنا بمراجعة وتأكيد حسابك التجاري.",

    icon: BadgeCheck,
  },

  {
    number: "03",

    titleEn: "Start Ordering",

    titleAr: "ابدأ الطلب",

    textEn:
      "Access wholesale prices and order instantly.",

    textAr:
      "شاهد أسعار الجملة وابدأ الطلب مباشرة.",

    icon: ShoppingBag,
  },
];

export default function HowItWorks({
  locale = "en",
}: {
  locale?: string;
}) {
  const isAr = locale === "ar";

  return (
    <section
      style={{
        padding: "100px 0",

        background:
          "linear-gradient(to bottom,#fafafa,#ffffff)",

        position: "relative",

        overflow: "hidden",
      }}
    >
      {/* GLOW */}
      <div
        style={{
          position: "absolute",

          width: 500,

          height: 500,

          borderRadius: "50%",

          background:
            "rgba(206,32,39,0.08)",

          filter: "blur(120px)",

          top: -120,

          left: -120,
        }}
      />

      {/* CONTAINER */}
      <div
        style={{
          width: "100%",

          padding: "0 60px",

          position: "relative",

          zIndex: 2,
        }}
      >
        {/* HEADER */}
        <div
          style={{
            textAlign: "center",

            marginBottom: 70,

            maxWidth: 760,

            marginInline: "auto",
          }}
        >
          <span
            style={{
              color: "#CE2027",

              fontWeight: 700,

              letterSpacing: "0.08em",

              fontSize: 13,
            }}
          >
            {isAr
              ? "كيف يعمل أمون"
              : "HOW AMOON WORKS"}
          </span>

          <h2
            className="font-display"
            style={{
              fontSize:
                "clamp(48px,5vw,76px)",

              marginTop: 18,

              marginBottom: 22,

              lineHeight: 0.95,

              color:
                "var(--amoon-text)",

              fontWeight: 900,
            }}
          >
            {isAr
              ? "ابدأ تجارتك بسهولة"
              : "Start Your Business Easily"}
          </h2>

          <p
            style={{
              color:
                "var(--amoon-text-light)",

              fontSize: 17,

              lineHeight: 1.9,

              maxWidth: 620,

              margin: "0 auto",
            }}
          >
            {isAr
              ? "خطوات بسيطة للوصول إلى أفضل أسعار الجملة وبدء الطلب."
              : "Simple steps to access wholesale prices and start ordering instantly."}
          </p>
        </div>

        {/* STEPS */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(auto-fit,minmax(320px,1fr))",

            gap: 30,
          }}
        >
          {steps.map((step, i) => {
            const Icon =
              step.icon;

            return (
              <div
                key={i}
                style={{
                  position:
                    "relative",

                  background:
                    "linear-gradient(180deg,#fff,#f9f9f9)",

                  borderRadius: 34,

                  padding: 38,

                  overflow:
                    "hidden",

                  boxShadow:
                    "0 15px 50px rgba(0,0,0,0.05)",

                  border:
                    "1px solid rgba(0,0,0,0.04)",

                  transition:
                    "0.35s",

                  textAlign: isAr
                    ? "right"
                    : "left",

                  direction: isAr
                    ? "rtl"
                    : "ltr",
                }}
              >
                {/* BIG NUMBER */}
                <div
                  style={{
                    position:
                      "absolute",

                    top: 10,

                    right: isAr
                      ? "auto"
                      : 20,

                    left: isAr
                      ? 20
                      : "auto",

                    fontSize: 92,

                    fontWeight: 900,

                    color:
                      "rgba(206,32,39,0.06)",

                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </div>

                {/* ICON */}
                <div
                  style={{
                    width: 74,

                    height: 74,

                    borderRadius: 24,

                    background:
                      "rgba(206,32,39,0.08)",

                    display: "flex",

                    alignItems:
                      "center",

                    justifyContent:
                      "center",

                    marginBottom: 28,

                    position:
                      "relative",

                    zIndex: 2,
                  }}
                >
                  <Icon
                    size={34}
                    color="#CE2027"
                  />
                </div>

                {/* TITLE */}
                <h3
                  style={{
                    fontSize: 28,

                    marginBottom: 16,

                    color:
                      "var(--amoon-text)",

                    fontWeight: 800,

                    position:
                      "relative",

                    zIndex: 2,
                  }}
                >
                  {isAr
                    ? step.titleAr
                    : step.titleEn}
                </h3>

                {/* TEXT */}
                <p
                  style={{
                    color:
                      "var(--amoon-text-light)",

                    lineHeight: 1.9,

                    fontSize: 15,

                    position:
                      "relative",

                    zIndex: 2,
                  }}
                >
                  {isAr
                    ? step.textAr
                    : step.textEn}
                </p>

                {/* LINE */}
                <div
                  style={{
                    width: 80,

                    height: 4,

                    borderRadius: 999,

                    background:
                      "#CE2027",

                    marginTop: 28,

                    position:
                      "relative",

                    zIndex: 2,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}