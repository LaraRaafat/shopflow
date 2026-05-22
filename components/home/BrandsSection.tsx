"use client";

import { useEffect, useState } from "react";
import { Package, Ruler, ArrowRight } from "lucide-react";

interface Brand {
  id: string;
  name: string;
  image: string;
  products: number;
  carton: string;
  size: string;
  badge: string;
  colors: string[];
}

export default function BrandsSection({
  locale = "ar",
}: {
  locale?: string;
}) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isAr = locale === "ar";

  useEffect(() => {
    async function fetchBrands() {
      try {
        setError(null);
        const res = await fetch("/api/brands");
        
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Failed to fetch brands");
        }

        const data = await res.json();
        console.log("Brands data:", data);

        if (Array.isArray(data)) {
          setBrands(data);
        } else {
          throw new Error("Invalid data format");
        }
      } catch (error) {
        console.error("Failed to fetch brands:", error);
        setError(String(error));
        setBrands([]); // ✅ بدّل بـ empty array في الخطأ
      } finally {
        setLoading(false);
      }
    }

    fetchBrands();
  }, []);

  if (loading) {
    return (
      <section className="brands-section">
        <div className="brands-container">
          <div className="brands-grid">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="brand-card"
                style={{ background: "#f0f0f0", minHeight: "400px" }}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="brands-section">
        <div className="brands-container">
          <p style={{ textAlign: "center", padding: "40px", color: "red" }}>
            Error loading brands: {error}
          </p>
        </div>
      </section>
    );
  }

  if (!brands || brands.length === 0) {
    return (
      <section className="brands-section">
        <div className="brands-container">
          <p style={{ textAlign: "center", padding: "40px" }}>
            {isAr ? "لا توجد ماركات" : "No brands available"}
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        id="brands"
        className="brands-section"
        dir={isAr ? "rtl" : "ltr"}
      >
        <div className="brands-container">
          {/* HEADER */}
          <div className="brands-header">
            <span className="section-badge">
              {isAr ? "الماركات العالمية" : "GLOBAL BRANDS"}
            </span>

            <h2 className="section-title">
              {isAr ? (
                <>
                  اكتشف أحدث
                  <br />
                  <span>الأحذية بالجملة</span>
                </>
              ) : (
                <>
                  Discover Premium
                  <br />
                  <span>Wholesale Footwear</span>
                </>
              )}
            </h2>
            <p className="section-subtitle">
              {isAr
                ? "تصفح أفضل المنتجات المتاحة للتجار"
                : "Browse premium footwear collections"}
            </p>
          </div>

          {/* GRID */}
          <div className="brands-grid">
            {brands.map((brand: Brand) => (
              <div key={brand.id} className="brand-card">
                {/* BADGE */}
                <div className="top-badge">{brand.badge}</div>

                {/* IMAGE */}
                <div className="image-wrap">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="brand-image"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://via.placeholder.com/220x220?text=" +
                        brand.name;
                    }}
                  />
                </div>

                {/* TITLE */}
                <div className="brand-top">
                  <div>
                    <h3>{brand.name}</h3>
                    <p>
                      {brand.products}{" "}
                      {isAr ? "منتج متاح" : "Products Available"}
                    </p>
                  </div>
                </div>

                {/* INFO */}
                <div className="brand-info">
                  <div className="info-row">
                    <Package size={16} />
                    <span>{isAr ? "الكرتونة" : "Carton"}</span>
                    <strong>{brand.carton}</strong>
                  </div>

                  <div className="info-row">
                    <Ruler size={16} />
                    <span>{isAr ? "المقاسات" : "Sizes"}</span>
                    <strong>{brand.size}</strong>
                  </div>
                </div>

                {/* COLORS */}
                <div className="color-swatches">
                  {brand.colors.map((color, index) => (
                    <span
                      key={index}
                      className="color-dot"
                      style={{ background: color }}
                    />
                  ))}
                </div>

                {/* BUTTON */}
                <button className="view-btn">
                  {isAr ? "سجل لكي ترى الأسعار" : "Register to View Prices"}
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .brands-section {
          padding: 120px 40px;
          background: linear-gradient(180deg, #ffffff, #f7f7f7);
        }

        .brands-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .brands-header {
          text-align: center;
          margin-bottom: 70px;
        }

        .section-badge {
          display: inline-block;
          padding: 10px 18px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(255, 0, 0, 0.1);
          color: #d60000;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.15em;
          margin-bottom: 22px;
        }

        .section-title {
          font-size: clamp(42px, 5vw, 72px);
          line-height: 1.05;
          font-weight: 900;
          color: #111;
          margin-bottom: 18px;
        }

        .section-title span {
          color: #ff3131;
        }

        .section-subtitle {
          max-width: 720px;
          margin: 0 auto;
          color: #666;
          font-size: 18px;
          line-height: 1.8;
        }

        .brands-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        .brand-card {
          background: white;
          border-radius: 30px;
          padding: 24px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
          transition: 0.35s;
        }

        .brand-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(255, 0, 0, 0.08);
        }

        .top-badge {
          display: inline-flex;
          margin-bottom: 18px;
          background: linear-gradient(135deg, #ff3131, #d60000);
          color: white;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 12px;
          border-radius: 999px;
        }

        .image-wrap {
          height: 220px;
          border-radius: 24px;
          overflow: hidden;
          background: #f8f8f8;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .brand-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.4s;
        }

        .brand-card:hover .brand-image {
          transform: scale(1.05);
        }

        .brand-top {
          margin-bottom: 20px;
        }

        .brand-top h3 {
          font-size: 24px;
          font-weight: 900;
          color: #111;
          margin-bottom: 8px;
        }

        .brand-top p {
          color: #777;
          font-size: 14px;
        }

        .brand-info {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 18px;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #555;
          font-size: 14px;
        }

        .info-row strong {
          color: #111;
        }

        .color-swatches {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .color-dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
          cursor: pointer;
          transition: 0.25s;
        }

        .color-dot:hover {
          transform: scale(1.15);
        }

        .view-btn {
          width: 100%;
          border: none;
          background: #CE2027;
          color: white;
          padding: 16px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.35s;
        }

        .view-btn:hover {
          background: #b91c22;
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(206, 32, 39, 0.28);
        }

        @media (max-width: 768px) {
          .brands-section {
            padding: 90px 20px;
          }
          .section-title {
            font-size: 42px;
          }
          .brands-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}