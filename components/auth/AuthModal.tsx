"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  mode: "login" | "register";
  onClose: () => void;
  onSwitch: (mode: "login" | "register") => void;
  locale?: string;
}

export default function AuthModal({ mode, onClose, onSwitch, locale = "en" }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "", email: "", password: "", phone: "", businessName: "", city: "",
  });

  const isAr = locale === "ar";

  const t = {
    login_title: isAr ? "مرحباً بعودتك 👋" : "Welcome Back 👋",
    login_sub: isAr ? "ادخل بياناتك للوصول لأسعار الجملة الحصرية" : "Enter your details to access exclusive wholesale prices",
    register_title: isAr ? "انضم لأمون 🚀" : "Join AMOON 🚀",
    register_sub: isAr ? "أنشئ حسابك وابدأ التداول بأفضل الأسعار" : "Create your account and start trading at best prices",
    full_name: isAr ? "الاسم الكامل" : "Full Name",
    business_name: isAr ? "اسم المحل / الشركة" : "Shop / Company Name",
    phone: isAr ? "رقم الموبايل" : "Mobile Number",
    city: isAr ? "المدينة" : "City",
    email: isAr ? "البريد الإلكتروني" : "Email Address",
    password: isAr ? "كلمة المرور" : "Password",
    login_btn: isAr ? "دخول ←" : "Sign In →",
    register_btn: isAr ? "إنشاء الحساب ←" : "Create Account →",
    loading: isAr ? "جاري التحميل..." : "Loading...",
    switch_register: isAr ? "مش عندك حساب؟" : "Don't have an account?",
    switch_register_link: isAr ? "سجّل الآن" : "Register Now",
    switch_login: isAr ? "عندك حساب؟" : "Have an account?",
    switch_login_link: isAr ? "ادخل هنا" : "Sign In",
    admin_hint: isAr ? "ادخل بـ admin@amoon.eg للوصول لداشبورد الأدمن" : "Login with admin@amoon.eg for admin dashboard",
    pending: isAr ? "الحساب في انتظار موافقة الأدمن" : "Account pending admin approval",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) { setError(data.error); setLoading(false); return; }
        onSwitch("login");
      } else {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email, password: form.password }),
        });
        const data = await res.json();
        if (!res.ok) {
          if (res.status === 403) setError(t.pending);
          else setError(data.error);
          setLoading(false);
          return;
        }
        localStorage.setItem("amoon_user", JSON.stringify(data.user));
        onClose();
        const prefix = locale === "ar" ? "/ar" : "/en";
        if (data.user.role === "ADMIN") {
          router.push(`${prefix}/admin`);
        } else {
          router.push(`${prefix}/dashboard`);
        }
      }
    } catch {
      setError("Network error");
    }
    setLoading(false);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--amoon-white)",
          border: "1px solid var(--amoon-border)",
          borderRadius: 16,
          padding: "40px",
          width: "100%",
          maxWidth: 440,
          position: "relative",
          animation: "slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          direction: isAr ? "rtl" : "ltr",
        }}
      >
        {/* Close */}
        <button onClick={onClose} style={{
          position: "absolute",
          top: 16,
          [isAr ? "left" : "right"]: 16,
          background: "var(--amoon-light)",
          border: "none",
          color: "var(--amoon-text)",
          width: 32,
          height: 32,
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>×</button>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{
            width: 36,
            height: 36,
            background: "var(--amoon-red)",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}>👟</div>
          <span className="font-display" style={{ fontSize: 28, color: "var(--amoon-red)" }}>AMOON</span>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: "var(--amoon-text)" }}>
          {mode === "login" ? t.login_title : t.register_title}
        </h2>
        <p style={{ fontSize: 13, color: "var(--amoon-text-light)", marginBottom: 24 }}>
          {mode === "login" ? t.login_sub : t.register_sub}
        </p>

        {error && (
          <div style={{
            background: "rgba(207,31,39,0.08)",
            border: "1px solid rgba(207,31,39,0.2)",
            borderRadius: 8,
            padding: "10px 14px",
            marginBottom: 16,
            fontSize: 13,
            color: "var(--amoon-red)",
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mode === "register" && (
            <>
              <div>
                <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.full_name}</label>
                <input className="amoon-input" type="text" placeholder={isAr ? "محمد أحمد" : "John Doe"} value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.business_name}</label>
                <input className="amoon-input" type="text" placeholder={isAr ? "محل أحمد للأحذية" : "Ahmed Shoes"} value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.phone}</label>
                  <input className="amoon-input" type="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.city}</label>
                  <input className="amoon-input" type="text" placeholder={isAr ? "القاهرة" : "Cairo"} value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                </div>
              </div>
            </>
          )}

          <div>
            <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.email}</label>
            <input className="amoon-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "var(--amoon-text-light)", fontWeight: 600, display: "block", marginBottom: 6 }}>{t.password}</label>
            <input className="amoon-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>

          {mode === "login" && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "var(--amoon-red-light)", border: "1px solid rgba(207,31,39,0.2)", borderRadius: 8 }}>
              <span style={{ fontSize: 16 }}>🔑</span>
              <div style={{ fontSize: 12, color: "var(--amoon-text-light)" }}>
                {t.admin_hint}
              </div>
            </div>
          )}

          <button type="submit" className="btn-red" style={{ marginTop: 6, padding: "14px", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} disabled={loading}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: "spin 1s linear infinite" }}>
                  <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                  <path d="M8 2a6 6 0 0 1 6 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                {t.loading}
              </span>
            ) : mode === "login" ? t.login_btn : t.register_btn}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--amoon-text-light)" }}>
          {mode === "login" ? t.switch_register : t.switch_login}{" "}
          <button onClick={() => onSwitch(mode === "login" ? "register" : "login")} style={{
            color: "var(--amoon-red)",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
            fontFamily: "inherit",
            fontSize: 13,
          }}>
            {mode === "login" ? t.switch_register_link : t.switch_login_link}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(40px) scale(0.95); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
      `}</style>
    </div>
  );
}
