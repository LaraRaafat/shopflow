"use client";

export default function ShippingSection({
  locale = "en",
}: {
  locale?: string;
}) {
  const isAr = locale === "ar";

  return (
    <section
      style={{
        padding: "80px 0",
        background: "#111",
        color: "white",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "rgba(206,32,39,0.12)",
          filter: "blur(100px)",
          top: -120,
          right: -120,
        }}
      />

      <div
        style={{
          width: "100%",
          padding: "0 60px",

          display: "grid",

          gridTemplateColumns:
            "1.1fr 1fr",

          gap: 50,

          alignItems: "center",

          position: "relative",

          zIndex: 2,
        }}
      >
        {/* LEFT */}
        <div
          style={{
            textAlign: isAr
              ? "right"
              : "left",

            direction: isAr
              ? "rtl"
              : "ltr",

            maxWidth: 640,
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
              ? "الشحن"
              : "SHIPPING"}
          </span>

          <h2
            className="font-display"
            style={{
              fontSize:
                "clamp(52px,5vw,78px)",

              lineHeight: 0.95,

              margin:
                "18px 0 26px",
            }}
          >
            {isAr ? (
              <>
                توصيل سريع
                <br />
                لجميع المحافظات
              </>
            ) : (
              <>
                Fast Delivery
                <br />
                Across Egypt
              </>
            )}
          </h2>

          <p
            style={{
              color: "#bdbdbd",

              lineHeight: 1.8,

              fontSize: 17,

              marginBottom: 35,

              maxWidth: 560,
            }}
          >
            {isAr
              ? "شبكة شحن احترافية تغطي جميع محافظات مصر مع متابعة لحظية للطلبات وتسليم سريع وآمن."
              : "Professional logistics network covering all Egypt with secure shipping and real-time tracking."}
          </p>

          {/* Shipping Companies */}
          <div
            style={{
              display: "flex",

              gap: 14,

              flexWrap: "wrap",

              justifyContent: isAr
                ? "flex-end"
                : "flex-start",

              marginBottom: 35,
            }}
          >
            {[
              "Bosta",
              "Aramex",
              "SMSA",
              "RedBox",
            ].map((item) => (
              <div
                key={item}
                style={{
                  padding:
                    "12px 18px",

                  border:
                    "1px solid rgba(255,255,255,0.08)",

                  borderRadius: 16,

                  background:
                    "rgba(255,255,255,0.04)",

                  backdropFilter:
                    "blur(10px)",

                  fontWeight: 600,

                  fontSize: 14,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",

              gap: 40,

              flexWrap: "wrap",

              justifyContent: isAr
                ? "flex-end"
                : "flex-start",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 36,

                  color: "#CE2027",

                  marginBottom: 6,
                }}
              >
                24H
              </h3>

              <span
                style={{
                  color: "#999",

                  fontSize: 14,
                }}
              >
                {isAr
                  ? "سرعة التوصيل"
                  : "Fast Delivery"}
              </span>
            </div>

            <div>
              <h3
                style={{
                  fontSize: 36,

                  color: "#CE2027",

                  marginBottom: 6,
                }}
              >
                +27
              </h3>

              <span
                style={{
                  color: "#999",

                  fontSize: 14,
                }}
              >
                {isAr
                  ? "محافظة"
                  : "Governorates"}
              </span>
            </div>

            <div>
              <h3
                style={{
                  fontSize: 36,

                  color: "#CE2027",

                  marginBottom: 6,
                }}
              >
                100%
              </h3>

              <span
                style={{
                  color: "#999",

                  fontSize: 14,
                }}
              >
                {isAr
                  ? "تغطية"
                  : "Coverage"}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          style={{
            position: "relative",

            display: "flex",

            justifyContent:
              "flex-start",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            alt="Shipping Truck"
            style={{
              width: "100%",

              borderRadius: 34,

              objectFit: "cover",

              height: 460,

              boxShadow:
                "0 25px 60px rgba(0,0,0,0.30)",
            }}
          />

          {/* Floating Card */}
          <div
            style={{
              position: "absolute",

              bottom: 24,

              left: isAr
                ? "auto"
                : 24,

              right: isAr
                ? 24
                : "auto",

              background:
                "rgba(255,255,255,0.08)",

              backdropFilter:
                "blur(14px)",

              border:
                "1px solid rgba(255,255,255,0.1)",

              padding: "18px 22px",

              borderRadius: 22,

              minWidth: 210,
            }}
          >
            <div
              style={{
                fontSize: 13,

                color: "#ccc",

                marginBottom: 6,
              }}
            >
              {isAr
                ? "حالة الشحنة"
                : "Shipment Status"}
            </div>

            <div
              style={{
                fontSize: 20,

                fontWeight: 700,
              }}
            >
              {isAr
                ? "في الطريق "
                : "On The Way "}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          section
            div[style*="grid"] {
            grid-template-columns:
              1fr !important;

            padding: 0 24px !important;
          }
        }
      `}</style>
    </section>
  );
}