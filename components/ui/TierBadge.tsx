"use client";
import { TIER_CONFIGS, TraderTier } from "@/lib/tiers";

interface Props { tier: TraderTier; showDiscount?: boolean; }

export default function TierBadge({ tier, showDiscount = false }: Props) {
  const config = TIER_CONFIGS[tier];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: `${config.color}22`, border: `1px solid ${config.color}55`,
      color: config.color, padding: "4px 10px", borderRadius: 6,
      fontSize: 12, fontWeight: 700, letterSpacing: "0.05em",
    }}>
      {config.icon} {config.label}
      {showDiscount && config.discountPct > 0 && <span style={{ opacity: 0.8 }}>−{config.discountPct}%</span>}
    </span>
  );
}
