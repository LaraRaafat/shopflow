export type TraderTier = "SILVER" | "GOLD" | "PREMIUM";

export const TIER_CONFIGS: Record<TraderTier, { label: string; labelAr: string; color: string; discountPct: number; icon: string; minOrder: number }> = {
  SILVER: { label: "Silver",  labelAr: "سيلفر",  color: "#A0A0A0", discountPct: 0,  icon: "🥈", minOrder: 0 },
  GOLD:   { label: "Gold",    labelAr: "جولد",    color: "#FFD700", discountPct: 5,  icon: "🥇", minOrder: 10000 },
  PREMIUM:{ label: "Premium", labelAr: "بريميوم", color: "#CF1F27", discountPct: 10, icon: "👑", minOrder: 50000 },
};

export function getPriceForTier(basePrice: number, tier: TraderTier): number {
  return basePrice * (1 - TIER_CONFIGS[tier].discountPct / 100);
}

export function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 900000) + 100000;
  return `AMN-${year}-${rand}`;
}
