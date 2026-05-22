
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AuthModal from "@/components/auth/AuthModal";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

interface Props {
  locale?: string;
}

export default function Navbar({ locale = "en" }: Props) {
  const [authMode, setAuthMode] = useState<
    "login" | "register" | null
  >(null);

  const isAr = locale === "ar";

  const t = {
    features: isAr ? "المميزات" : "Features",
    brands: isAr ? "البراندات" : "Brands",
    about: isAr ? "من نحن" : "About",
    services: isAr ? "الخدمات" : "Services",

    categories: isAr ? "الأقسام" : "Categories",

    men: isAr ? "رجالي" : "Men",
    women: isAr ? "حريمي" : "Women",
    kids: isAr ? "أطفال" : "Kids",
    other: isAr ? "أخرى" : "Other",

    login: isAr ? "تسجيل الدخول" : "Sign In",
    register: isAr ? "إنشاء حساب" : "Register",
  };

  return (
    <>
      <nav className="navbar">
        {/* LOGO */}
        <Link href={`/${locale}`} className="logoWrap">
          <Image
            src="/logo.png"
            alt="AMOON"
            width={150}
            height={53}
            priority
            className="logo"
          />
        </Link>

        {/* CENTER */}
        <div className="navLinks">
          <a href="#features">{t.features}</a>

          <a href="#brands">{t.brands}</a>

          <a href="#about">{t.about}</a>

          <a href="#services">{t.services}</a>

          <div className="dropdown">
            <span>{t.categories}</span>

            <div className="dropdownMenu">
              <a href="#">{t.men}</a>

              <a href="#">{t.women}</a>

              <a href="#">{t.kids}</a>

              <a href="#">{t.other}</a>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="rightSide">
          <LanguageSwitcher currentLocale={locale} />

          <button
            onClick={() => setAuthMode("login")}
            className="loginBtn"
          >
            {t.login}
          </button>

          <button
            onClick={() => setAuthMode("register")}
            className="registerBtn"
          >
            {t.register}
          </button>
        </div>
      </nav>

      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitch={(m) => setAuthMode(m)}
          locale={locale}
        />
      )}

      <style jsx>{`
        .navbar {
          position: fixed;

          top: 18px;

          left: 50%;

          transform: translateX(-50%);

          width: calc(100% - 40px);

          max-width: 1400px;

          z-index: 999;

          display: flex;

          align-items: center;

          justify-content: space-between;

          padding: 14px 24px;

          background: rgba(15, 15, 15, 0.55);

          backdrop-filter: blur(8px);

          border: 1px solid rgba(255,255,255,0.08);

          border-radius: 24px;

          box-shadow:
            0 10px 40px rgba(0,0,0,0.25),
            inset 0 1px 0 rgba(255,255,255,0.04);
        }

        .logo {
          object-fit: contain;
          height: auto;
        }

        .navLinks {
          display: flex;

          align-items: center;

          gap: 28px;
        }

        .navLinks a,
        .dropdown span {
          color: rgba(255,255,255,0.82);

          text-decoration: none;

          font-size: 14px;

          font-weight: 600;

          transition: 0.3s;

          cursor: pointer;
        }

        .navLinks a:hover,
        .dropdown:hover span {
          color: #CE2228;
        }

        .dropdown {
          position: relative;
        }

        .dropdownMenu {
          position: absolute;

          top: 38px;

          left: 0;

          background: rgba(10,10,10,0.92);

          border: 1px solid rgba(255,255,255,0.08);

          backdrop-filter: blur(8px);

          border-radius: 18px;

          min-width: 180px;

          padding: 10px;

          opacity: 0;

          visibility: hidden;

          transform: translateY(10px);

          transition: 0.3s;
        }

        .dropdown:hover .dropdownMenu {
          opacity: 1;

          visibility: visible;

          transform: translateY(0);
        }

        .dropdownMenu a {
          display: block;

          padding: 12px 14px;

          border-radius: 12px;
        }

        .dropdownMenu a:hover {
          background: rgba(255,255,255,0.06);
        }

        .rightSide {
          display: flex;

          align-items: center;

          gap: 14px;
        }

        .loginBtn {
          background: transparent;

          border: 1px solid rgba(255,255,255,0.12);

          color: white;

          padding: 12px 18px;

          border-radius: 14px;

          cursor: pointer;

          font-size: 14px;

          font-weight: 700;

          transition: 0.3s;
        }

        .loginBtn:hover {
          background: rgba(255,255,255,0.08);
        }

        .registerBtn {
          background:
            linear-gradient(
              135deg,
              #CE2228,
              #d60000
            );

          border: none;

          color: white;

          padding: 12px 20px;

          border-radius: 14px;

          cursor: pointer;

          font-size: 14px;

          font-weight: 700;

          box-shadow:
            0 8px 24px rgba(255,0,0,0.25);

          transition: 0.3s;
        }

        .registerBtn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 12px 30px rgba(255,0,0,0.35);
        }

        @media (max-width: 1100px) {
          .navLinks {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            width: calc(100% - 20px);

            padding: 12px 16px;
          }

          .logo {
            width: 110px;
          }

          .rightSide {
            gap: 8px;
          }

          .loginBtn,
          .registerBtn {
            padding: 10px 14px;

            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
}