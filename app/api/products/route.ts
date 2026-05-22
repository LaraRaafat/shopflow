import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const tier = searchParams.get("tier") || "SILVER";

    const products = await prisma.product.findMany({
      include: { brand: true },
      where: { isAvailable: true },
    });

    const result = products.map((p: any) => {
      let price = p.silverPrice;
      if (tier === "GOLD") price = p.goldPrice;
      if (tier === "PREMIUM") price = p.premiumPrice;
      return { ...p, displayPrice: price };
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}