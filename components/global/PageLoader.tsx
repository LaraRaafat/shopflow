"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () =>
      clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "white",
        zIndex: 999999,

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        flexDirection: "column",

        gap: 24,
      }}
    >
      {/* LOGO */}
      <img
        src="/logo.png"
        alt="AMOON"
        style={{
          width: 170,

          animation:
            "fadeScale 1.2s ease",
        }}
      />

      {/* LOADING BAR */}
      <div
        style={{
          width: 180,
          height: 4,

          background:
            "rgba(0,0,0,0.08)",

          borderRadius: 999,

          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "60%",

            height: "100%",

            background: "#CE2027",

            borderRadius: 999,

            animation:
              "loading 1.4s infinite",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }

          100% {
            transform: translateX(300%);
          }
        }

        @keyframes fadeScale {
          0% {
            opacity: 0;

            transform: scale(0.9);
          }

          100% {
            opacity: 1;

            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}