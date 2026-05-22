"use client";

import { useState } from "react";
import AuthModal from "@/components/auth/AuthModal";

export default function HeroSection({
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
      <section className="hero-wrapper">
        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="hero-video"
        >
          <source
            src="/shoes.mp4"
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}
        <div className="hero-overlay" />

        {/* GLOW */}
        <div className="hero-glow" />

        {/* CONTENT */}
        <div
          className={`hero-content ${
            isAr ? "rtl" : ""
          }`}
          dir={isAr ? "rtl" : "ltr"}
        >
          <div className="hero-badge">
            {isAr
              ? "منصة الجملة الأولى في مصر"
              : "EGYPT'S #1 FOOTWEAR PLATFORM"}
          </div>

          <h1 className="hero-title">
            {isAr ? (
              <>
                منصة الجملة
                <br />
                <span>للأحذية</span>
                <br />
                الحديثة
              </>
            ) : (
              <>
                NEXT GEN
                <br />
                <span>FOOTWEAR</span>
                <br />
                WHOLESALE
              </>
            )}
          </h1>

          <p className="hero-subtitle">
            {isAr
              ? "منصة احترافية تربط التجار بأفضل الموردين بأسعار جملة حقيقية."
              : "Premium wholesale marketplace connecting retailers with trusted footwear suppliers across Egypt."}
          </p>

          <div className="hero-actions">
            <button
              onClick={() =>
                setAuthMode(
                  "register"
                )
              }
              className="btn-primary"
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
              className="btn-secondary"
            >
              {isAr
                ? "تسجيل الدخول"
                : "Login"}
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="hero-stats">
          <div>
            <h2>500+</h2>
            <p>
              {isAr
                ? "تاجر"
                : "Retailers"}
            </p>
          </div>

          <div>
            <h2>50K+</h2>
            <p>
              {isAr
                ? "منتج"
                : "Products"}
            </p>
          </div>

          <div>
            <h2>15+</h2>
            <p>
              {isAr
                ? "براند"
                : "Brands"}
            </p>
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

      <style jsx>{`
  .hero-wrapper {
    position: relative;

    min-height: 100vh;

    overflow: hidden;

    display: flex;

    align-items: center;

    justify-content: flex-start;

    background: #000;
  }

  .hero-video {
    position: absolute;

    inset: 0;

    width: 100%;

    height: 100%;

    object-fit: cover;

    z-index: 0;

    opacity: 0.5;

    transform: scale(1.03);

    filter:
      brightness(0.75)
      saturate(1.05);
  }

  .hero-overlay {
    position: absolute;

    inset: 0;

    background:
      linear-gradient(
        to right,
        rgba(0,0,0,0.72),
        rgba(0,0,0,0.22)
      );

    z-index: 1;
  }

  .hero-glow {
    position: absolute;

    width: 550px;

    height: 550px;

    background:
      rgba(255,49,49,0.14);

    filter: blur(90px);

    border-radius: 50%;

    top: -120px;

    right: -100px;

    z-index: 1;
  }

  .hero-content {
    position: relative;

    z-index: 2;

    width: 100%;

    padding:
      160px
      120px
      220px;

    display: flex;

    flex-direction: column;

    align-items: flex-start;

    justify-content: center;
  }

  /* RTL */
  .rtl {
    direction: rtl;
  }

  .rtl .hero-title,
  .rtl .hero-subtitle,
  .rtl .hero-actions,
  .rtl .hero-badge {
    text-align: right;

    align-self: flex-start;
  }

  .hero-badge {
    display: inline-block;

    padding: 10px 18px;

    border:
      1px solid rgba(255,255,255,0.12);

    background:
      rgba(255,255,255,0.06);

    border-radius: 999px;

    color: white;

    font-size: 12px;

    letter-spacing: 2px;

    margin-bottom: 24px;

    font-weight: 700;

    backdrop-filter:
      blur(10px);
  }

  .hero-title {
    font-size:
      clamp(48px,6vw,88px);

    line-height: 1.02;

    font-weight: 900;

    color: white;

    margin-bottom: 24px;

    letter-spacing: -0.05em;

    max-width: 620px;

    text-shadow:
      0 4px 20px
      rgba(0,0,0,0.35);

    text-align: left;
  }

  .hero-title span {
    color: #CE2027;
  }

  .hero-subtitle {
    max-width: 560px;

    font-size: 18px;

    line-height: 1.9;

    color:
      rgba(255,255,255,0.75);

    margin-bottom: 40px;

    text-align: left;
  }

  .hero-actions {
    display: flex;

    gap: 16px;

    flex-wrap: wrap;
  }

  .btn-primary {
    background:
      linear-gradient(
        135deg,
        #CE2027,
        #d60000
      );

    color: white;

    border: none;

    padding:
      16px 34px;

    border-radius: 16px;

    font-size: 15px;

    font-weight: 700;

    cursor: pointer;

    transition: 0.3s;

    box-shadow:
      0 10px 28px
      rgba(255,0,0,0.28);
  }

  .btn-primary:hover {
    transform:
      translateY(-2px);
  }

  .btn-secondary {
    background:
      rgba(255,255,255,0.06);

    border:
      1px solid rgba(255,255,255,0.12);

    color: white;

    padding:
      16px 34px;

    border-radius: 16px;

    font-size: 15px;

    font-weight: 700;

    cursor: pointer;

    transition: 0.3s;

    backdrop-filter:
      blur(10px);
  }

  .btn-secondary:hover {
    background:
      rgba(255,255,255,0.12);
  }

  .hero-stats {
    position: absolute;

    bottom: 24px;

    left: 50%;

    transform:
      translateX(-50%);

    z-index: 2;

    width:
      calc(100% - 120px);

    max-width: 760px;

    display: flex;

    justify-content:
      space-around;

    align-items: center;

    background:
      rgba(10,10,10,0.55);

    backdrop-filter:
      blur(8px);

    border:
      1px solid rgba(255,255,255,0.06);

    border-radius: 22px;

    padding: 18px 10px;
  }

  .hero-stats h2 {
    color: white;

    font-size: 30px;

    margin-bottom: 6px;
  }

  .hero-stats p {
    color:
      rgba(255,255,255,0.65);

    font-size: 13px;
  }

  @media (max-width: 768px) {
    .hero-content {
      padding:
        140px
        24px
        260px;
    }

    .hero-title {
      font-size: 56px;
    }

    .hero-subtitle {
      font-size: 16px;
    }

    .hero-stats {
      flex-direction: column;

      gap: 20px;

      text-align: center;

      width:
        calc(100% - 40px);

      bottom: 16px;
    }

    .btn-primary,
    .btn-secondary {
      width: 100%;
    }
  }
`}</style>
    </>
  );
}