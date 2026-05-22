"use client";

const categories = [
  {
    titleEn: "Men",
    titleAr: "رجالي",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },

  {
    titleEn: "Women",
    titleAr: "حريمي",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
  },

  {
    titleEn: "Kids",
    titleAr: "أطفال",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782",
  },

  {
    titleEn: "Sports",
    titleAr: "رياضي",
    image:
      "https://images.unsplash.com/photo-1518002171953-a080ee817e1f",
  },

  {
    titleEn: "Slippers",
    titleAr: "شباشب",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
  },

  {
    titleEn: "Sandals",
    titleAr: "صنادل",
    image:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f",
  },
];

export default function CategoriesSection({
  locale = "en",
}: {
  locale?: string;
}) {
  const isAr = locale === "ar";

  return (
    <section
      style={{
        padding: "110px 40px",
        background:
          "linear-gradient(to bottom,#fff,#f8f8f8)",
      }}
    >
      <div
        style={{
          maxWidth: 1300,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 70,
          }}
        >
          <h2
            className="font-display"
            style={{
              fontSize:
                "clamp(40px,5vw,72px)",
              marginBottom: 18,
              color: "var(--amoon-text)",
            }}
          >
            {isAr
              ? "تصفح الأقسام"
              : "Explore Categories"}
          </h2>

          <p
            style={{
              color:
                "var(--amoon-text-light)",
              fontSize: 18,
            }}
          >
            {isAr
              ? "تشكيلات أحذية جملة لكل الأسواق"
              : "Premium wholesale footwear collections for every market"}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(320px,1fr))",
            gap: 28,
          }}
        >
          {categories.map((cat, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                height: 430,
                overflow: "hidden",
                borderRadius: 32,
                cursor: "pointer",
              }}
            >
              <img
                src={cat.image}
                alt={isAr ? cat.titleAr : cat.titleEn}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "1s",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top,rgba(0,0,0,0.75),rgba(0,0,0,0.15))",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: 30,
                  left: isAr ? "auto" : 30,
                  right: isAr ? 30 : "auto",
                  color: "white",
                  textAlign: isAr
                    ? "right"
                    : "left",
                }}
              >
                <h3
                  className="font-display"
                  style={{
                    fontSize: 40,
                    marginBottom: 12,
                  }}
                >
                  {isAr
                    ? cat.titleAr
                    : cat.titleEn}
                </h3>

                <button
                  style={{
                    border: "none",
                    background: "#CE2027",
                    color: "white",
                    padding:
                      "14px 28px",
                    borderRadius: 16,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontSize: 15,
                  }}
                >
                  {isAr
                    ? "استكشف"
                    : "Explore"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}