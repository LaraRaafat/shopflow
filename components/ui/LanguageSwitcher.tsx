"use client";
import { usePathname, useRouter } from "next/navigation";

interface Props { currentLocale: string; }

export default function LanguageSwitcher({ currentLocale }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const toggle = () => {
    const next = currentLocale === "en" ? "ar" : "en";
    const newPath = pathname.replace(/^\/(en|ar)/, `/${next}`);
    router.push(newPath);
  };

  return (
    <button onClick={toggle} style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      background: "var(--amoon-light)",
      border: "1px solid var(--amoon-border)",
      borderRadius: 8,
      padding: "6px 14px",
      cursor: "pointer",
      color: "var(--amoon-text)",
      fontFamily: "'Cairo', 'Poppins', sans-serif",
      fontWeight: 700,
      fontSize: 13,
      transition: "all 0.2s",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = "var(--amoon-red)";
      e.currentTarget.style.background = "var(--amoon-red-light)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = "var(--amoon-border)";
      e.currentTarget.style.background = "var(--amoon-light)";
    }}
    >
      <span style={{ fontSize: 16 }}>{currentLocale === "en" ? "🇪🇬" : "🇬🇧"}</span>
      <span>{currentLocale === "en" ? "عربي" : "EN"}</span>
    </button>
  );
}
