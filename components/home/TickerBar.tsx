"use client";

interface Props {
  locale?: string;
}

export default function TickerBar({
  locale = "en",
}: Props) {
  const isAr = locale === "ar";

  const items = isAr
    ? [
        "نايكي",
        "أديداس",
        "بوما",
        "ريبوك",
        "سكيتشرز",
        "فانز",
        "كونفرس",
        "أندر أرمور",
      ]
    : [
        "NIKE",
        "ADIDAS",
        "PUMA",
        "REEBOK",
        "SKECHERS",
        "VANS",
        "CONVERSE",
        "UNDER ARMOUR",
      ];

  const doubled = [...items, ...items];

  return (
    <>
      <section
        className="ticker"
        dir={isAr ? "rtl" : "ltr"}
      >
        <div
          className="ticker-track"
          style={{
            animation: `${
              isAr
                ? "moveReverse"
                : "move"
            } 18s linear infinite`,
          }}
        >
          {doubled.map((item, i) => (
            <div
              key={i}
              className="ticker-item"
            >
              <span>{item}</span>

              <small>✦</small>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .ticker {
          width: 100%;

          overflow: hidden;

          background: #CE2027;

          padding: 14px 0;

          position: relative;

          border-top:
            1px solid rgba(255,255,255,0.08);

          border-bottom:
            1px solid rgba(255,255,255,0.08);
        }

        .ticker-track {
          display: flex;

          width: max-content;

          will-change: transform;
        }

        .ticker-item {
          display: flex;

          align-items: center;

          gap: 18px;

          padding-inline: 24px;

          white-space: nowrap;

          color: white;

          font-weight: 800;

          letter-spacing: 0.08em;

          font-size: 15px;

          opacity: 0.95;
        }

        .ticker-item span {
          transition: 0.3s;
        }

        .ticker-item:hover span {
          opacity: 0.8;

          transform: scale(1.05);
        }

        .ticker-item small {
          color: rgba(255,255,255,0.55);

          font-size: 10px;
        }

        @keyframes move {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @keyframes moveReverse {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .ticker {
            padding: 12px 0;
          }

          .ticker-item {
            font-size: 13px;

            padding-inline: 18px;

            gap: 14px;
          }
        }
      `}</style>
    </>
  );
}