"use client";

import Image from "next/image";
import {
  ShieldCheck,
  Truck,
  Boxes,
} from "lucide-react";
const features = [
  {
    icon: <ShieldCheck />,
    titleEn: "Exclusive Prices",
    titleAr: "أسعار حصرية",
    descEn:
      "Only registered traders can access real wholesale pricing.",
    descAr:
      "أسعار الجملة الحقيقية متاحة فقط للتجار المسجلين.",
  },
  {
    icon: <Truck />,
    titleEn: "Fast Shipping",
    titleAr: "شحن سريع",
    descEn:
      "Nationwide delivery with fast and secure shipping.",
    descAr:
      "شحن سريع وآمن لجميع المحافظات داخل مصر.",
  },
  {
    icon: <Boxes />,
    titleEn: "Bulk Orders",
    titleAr: "طلبات جملة",
    descEn:
      "Order full cartons with flexible quantities.",
    descAr:
      "اطلب كميات كبيرة وكارتين كاملة بسهولة.",
  },
];

export default function FeaturesSection({
  locale = "en",
}: {
  locale?: string;
}) {
  const isAr = locale === "ar";

  return (
    <>
      <section
        className="features-section"
        dir={isAr ? "rtl" : "ltr"}
      >
        {/* ABSTRACT BACKGROUND */}
        <div className="bg-shape shape-1" />
        <div className="bg-shape shape-2" />
        <div className="bg-shape shape-3" />
        <div className="bg-shape shape-4" />

        <div className="bg-dot dot-1" />
        <div className="bg-dot dot-2" />
        <div className="bg-dot dot-3" />

        <div className="features-container">
          {/* LEFT */}
          <div className="features-content">
            <span className="section-badge">
              {isAr
                ? "لماذا AMOON ؟"
                : "WHY AMOON"}
            </span>

            <h2 className="section-title">
              {isAr ? (
                <>
                  كل ما يحتاجه
                  <br />
                  <span>التاجر الحديث</span>
                </>
              ) : (
                <>
                  Everything Modern
                  <br />
                  <span>Retailers Need</span>
                </>
              )}
            </h2>

            <p className="section-desc">
              {isAr
                ? "منصة احترافية مصممة لتسهيل تجارة الأحذية بالجملة داخل مصر بأفضل الأسعار والخدمات."
                : "A premium wholesale platform designed to simplify footwear trading across Egypt."}
            </p>

            <div className="features-grid">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="feature-card"
                >
                  <div className="feature-icon">
                    {f.icon}
                  </div>

                  <div>
                    <h3>
                      {isAr
                        ? f.titleAr
                        : f.titleEn}
                    </h3>

                    <p>
                      {isAr
                        ? f.descAr
                        : f.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="image-side">
            <div className="image-card">
             <Image
  src="/delivery.png"
  alt=""
  fill
  sizes="100vw"
/>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .features-section {
          position: relative;

          overflow: hidden;

          padding:
            120px
            40px;

          background:
            linear-gradient(
              135deg,
              #f7f7f7 0%,
              #ffffff 50%,
              #f4f4f4 100%
            );
        }

        /* ABSTRACT SHAPES */

        .bg-shape {
          position: absolute;

          background:
            linear-gradient(
              135deg,
              rgba(0,0,0,0.04),
              rgba(0,0,0,0.02)
            );

          border-radius: 999px;

          z-index: 0;
        }

        .shape-1 {
          width: 420px;
          height: 70px;

          top: -20px;
          right: -80px;

          transform: rotate(-45deg);
        }

        .shape-2 {
          width: 300px;
          height: 60px;

          top: 120px;
          right: 120px;

          transform: rotate(-45deg);
        }

        .shape-3 {
          width: 360px;
          height: 65px;

          bottom: 40px;
          left: -100px;

          transform: rotate(-45deg);
        }

        .shape-4 {
          width: 280px;
          height: 55px;

          bottom: 180px;
          left: 120px;

          transform: rotate(-45deg);
        }

        /* DOTS */

        .bg-dot {
          position: absolute;

          border-radius: 50%;

          background:
            rgba(0,0,0,0.05);

          z-index: 0;
        }

        .dot-1 {
          width: 70px;
          height: 70px;

          top: 60px;
          right: 340px;
        }

        .dot-2 {
          width: 55px;
          height: 55px;

          bottom: 220px;
          left: 260px;
        }

        .dot-3 {
          width: 80px;
          height: 80px;

          bottom: 60px;
          right: 220px;
        }

        /* CONTAINER */

        .features-container {
          position: relative;

          z-index: 2;

          max-width: 1300px;

          margin: 0 auto;

          display: grid;

          grid-template-columns:
            1.1fr
            0.9fr;

          gap: 60px;

          align-items: center;
        }

        /* TEXT */

        .section-badge {
          display: inline-block;

          padding: 10px 18px;

          border-radius: 999px;

          background:
            rgba(255,255,255,0.7);

          border:
            1px solid rgba(255,49,49,0.12);

          color: #d60000;

          font-size: 12px;

          font-weight: 800;

          letter-spacing: 0.15em;

          margin-bottom: 24px;
        }

        .section-title {
          font-size:
            clamp(42px, 5vw, 72px);

          line-height: 1.08;

          font-weight: 900;

          color: #111;

          margin-bottom: 24px;
        }

        .section-title span {
          color: #CE2027;
        }

        .section-desc {
          color: #666;

          font-size: 18px;

          line-height: 1.8;

          max-width: 620px;

          margin-bottom: 42px;
        }

        /* CARDS */

        .features-grid {
          display: grid;

          gap: 20px;
        }

        .feature-card {
          display: flex;

          align-items: flex-start;

          gap: 18px;

          padding: 24px;

          border-radius: 24px;

          background:
            rgba(255,255,255,0.72);

          border:
            1px solid rgba(255,255,255,0.9);

          box-shadow:
            0 10px 30px rgba(0,0,0,0.05);

          transition: 0.3s;
        }

        .feature-card:hover {
          transform:
            translateY(-5px);

          box-shadow:
            0 18px 40px rgba(255,0,0,0.10);
        }

        .feature-icon {
          min-width: 58px;

          width: 58px;
          height: 58px;

          border-radius: 18px;

          background:
            linear-gradient(
              135deg,
              #CE2027,
              #d60000
            );

          display: flex;

          align-items: center;

          justify-content: center;

          font-size: 24px;

          box-shadow:
            0 10px 24px
            rgba(255,0,0,0.18);
        }

        .feature-card h3 {
          color: #111;

          font-size: 18px;

          margin-bottom: 8px;

          font-weight: 800;
        }

        .feature-card p {
          color: #666;

          font-size: 14px;

          line-height: 1.7;
        }

        /* IMAGE */

        .image-side {
          display: flex;

          justify-content: center;
        }

        .image-card {
          position: relative;

          width: 100%;

          max-width: 500px;

          height: 650px;

          border-radius: 40px;

          overflow: hidden;

          background: white;

          border:
            1px solid rgba(255,255,255,0.9);

          box-shadow:
            0 20px 50px rgba(0,0,0,0.08);
        }

        .delivery-image {
          object-fit: cover;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .features-container {
            grid-template-columns: 1fr;

            gap: 50px;
          }

          .image-card {
            height: 500px;
          }
        }

        @media (max-width: 768px) {
          .features-section {
            padding:
              90px
              20px;
          }

          .section-title {
            font-size: 42px;
          }

          .section-desc {
            font-size: 16px;
          }

          .feature-card {
            padding: 18px;
          }

          .image-card {
            height: 420px;

            border-radius: 28px;
          }
        }
      `}</style>
    </>
  );
}