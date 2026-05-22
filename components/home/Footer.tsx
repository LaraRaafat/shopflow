"use client";

export default function Footer({
  locale = "ar",
}: {
  locale?: string;
}) {
  const isAr = locale === "ar";

  const storeSections = isAr
    ? [
        "قسم الرجالي",
        "قسم الشبابي",
        "قسم الحريمي",
        "قسم الأطفال",
        "قسم البيبي",
      ]
    : [
        "Men Section",
        "Youth Section",
        "Women Section",
        "Kids Section",
        "Baby Section",
      ];

  const customerService = isAr
    ? [
        "اتصل بنا",
        "طلبات الجملة",
        "الكاتالوج",
        "سياسة الشحن والدفع",
        "الاسترداد والإرجاع",
      ]
    : [
        "Contact Us",
        "Wholesale Orders",
        "Catalog",
        "Shipping & Payment",
        "Returns & Refunds",
      ];

  const accountLinks = isAr
    ? [
        "حسابي",
        "تتبع طلباتي",
        "العروض والتخفيضات",
        "إلحق",
        "قائمة الانتظار",
      ]
    : [
        "My Account",
        "Track Orders",
        "Offers & Discounts",
        "Flash Deals",
        "Wishlist",
      ];

  return (
    <footer
      style={{
        background: "#0c0c0c",
        color: "white",
        position: "relative",
        overflow: "hidden",
        marginTop: 80,
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "rgba(206,32,39,0.10)",
          filter: "blur(120px)",
          top: -200,
          right: -120,
        }}
      />

      {/* TOP */}
      <div
        style={{
          padding:
            "90px 60px 60px",

          display: "grid",

          gridTemplateColumns:
            "1.4fr 1fr 1fr 1fr",

          gap: 60,

          position: "relative",

          zIndex: 2,
        }}
      >
        {/* BRAND */}
        <div
          style={{
            textAlign: isAr
              ? "right"
              : "left",

            direction: isAr
              ? "rtl"
              : "ltr",
          }}
        >
          <img
            src="/logo.png"
            alt="AMOON"
            style={{
              width: 170,
              marginBottom: 26,
            }}
          />

          <p
            style={{
              color:
                "rgba(255,255,255,0.72)",

              lineHeight: 2,

              fontSize: 15,

              maxWidth: 420,
            }}
          >
            {isAr
              ? "أنشأ مصنع آمون علامته التجارية عام 2018. آمون ماركة مصرية تُدار بأيادٍ مصرية باستخدام أجود الخامات مثل EVA و PVC و PCU مع تصميمات خفيفة ومرنة ومريحة ومانعة للانزلاق بأسعار تنافسية."
              : "AMOON was established in 2018 as an Egyptian footwear brand managed by Egyptian hands using premium EVA, PVC and PCU materials with lightweight, flexible and anti-slip designs at competitive prices."}
          </p>

          {/* Address */}
          <div
            style={{
              marginTop: 34,
            }}
          >
            <h4
              style={{
                fontSize: 18,
                marginBottom: 14,
                color: "#CE2027",
              }}
            >
              {isAr
                ? "عنوان الإدارة"
                : "Head Office"}
            </h4>

            <p
              style={{
                color:
                  "rgba(255,255,255,0.65)",

                lineHeight: 1.9,

                fontSize: 14,
              }}
            >
              {isAr
                ? "6 شارع الثورة - الوحدة العربية - شبرا الخيمة - محافظة القليوبية - مصر"
                : "6 El Thawra St, Arab Unity, Shubra El Kheima, Qalyubia, Egypt"}
            </p>
          </div>
        </div>

        {/* STORE */}
        <div
          style={{
            textAlign: isAr
              ? "right"
              : "left",

            direction: isAr
              ? "rtl"
              : "ltr",
          }}
        >
          <h3
            style={{
              marginBottom: 24,

              fontSize: 22,

              color: "white",
            }}
          >
            {isAr
              ? "أقسام المتجر"
              : "Store Sections"}
          </h3>

          <div
            style={{
              display: "flex",

              flexDirection:
                "column",

              gap: 14,
            }}
          >
            {storeSections.map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    color:
                      "rgba(255,255,255,0.68)",

                    textDecoration:
                      "none",

                    transition:
                      "0.3s",

                    fontSize: 15,
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>

        {/* CUSTOMER */}
        <div
          style={{
            textAlign: isAr
              ? "right"
              : "left",

            direction: isAr
              ? "rtl"
              : "ltr",
          }}
        >
          <h3
            style={{
              marginBottom: 24,

              fontSize: 22,

              color: "white",
            }}
          >
            {isAr
              ? "خدمة العملاء"
              : "Customer Service"}
          </h3>

          <div
            style={{
              display: "flex",

              flexDirection:
                "column",

              gap: 14,
            }}
          >
            {customerService.map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    color:
                      "rgba(255,255,255,0.68)",

                    textDecoration:
                      "none",

                    transition:
                      "0.3s",

                    fontSize: 15,
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>

        {/* ACCOUNT */}
        <div
          style={{
            textAlign: isAr
              ? "right"
              : "left",

            direction: isAr
              ? "rtl"
              : "ltr",
          }}
        >
          <h3
            style={{
              marginBottom: 24,

              fontSize: 22,

              color: "white",
            }}
          >
            {isAr
              ? "الحساب"
              : "Account"}
          </h3>

          <div
            style={{
              display: "flex",

              flexDirection:
                "column",

              gap: 14,
            }}
          >
            {accountLinks.map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    color:
                      "rgba(255,255,255,0.68)",

                    textDecoration:
                      "none",

                    transition:
                      "0.3s",

                    fontSize: 15,
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>

          {/* Social */}
          <div
            style={{
              marginTop: 36,
            }}
          >
            <h4
              style={{
                marginBottom: 16,

                color: "#CE2027",

                fontSize: 18,
              }}
            >
              {isAr
                ? "تابع حساباتنا"
                : "Follow Us"}
            </h4>

            <div
              style={{
                display: "flex",

                gap: 14,
              }}
            >
              {[
                "FB",
                "IG",
                "TT",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    width: 44,

                    height: 44,

                    borderRadius: 14,

                    background:
                      "rgba(255,255,255,0.06)",

                    border:
                      "1px solid rgba(255,255,255,0.08)",

                    display: "flex",

                    alignItems:
                      "center",

                    justifyContent:
                      "center",

                    fontSize: 13,

                    fontWeight: 700,

                    cursor: "pointer",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div
        style={{
          borderTop:
            "1px solid rgba(255,255,255,0.06)",

          padding:
            "24px 60px",

          display: "flex",

          justifyContent:
            "space-between",

          alignItems: "center",

          flexWrap: "wrap",

          gap: 20,

          position: "relative",

          zIndex: 2,
        }}
      >
        <p
          style={{
            color:
              "rgba(255,255,255,0.5)",

            fontSize: 14,
          }}
        >
          © 2026 AMOON. All Rights
          Reserved.
        </p>

        <p
          style={{
            color:
              "rgba(255,255,255,0.45)",

            fontSize: 13,
          }}
        >
          {isAr
            ? "صنع بحب في مصر 🇪🇬"
            : "Made with passion in Egypt 🇪🇬"}
        </p>
      </div>

      {/* MOBILE */}
      <style jsx>{`
        @media (max-width: 1000px) {
          footer div[style*="grid"] {
            grid-template-columns: 1fr !important;

            padding: 70px 24px 40px !important;
          }

          footer div[style*="space-between"] {
            padding: 20px 24px !important;

            flex-direction: column;

            text-align: center;
          }
        }

        a:hover {
          color: #CE2027 !important;
        }
      `}</style>
    </footer>
  );
}