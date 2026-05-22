import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const tier = searchParams.get("tier");

  const traders = await (prisma as any).trader.findMany({
    where: {
      status: status ? (status as any) : undefined,
      tier: tier ? (tier as any) : undefined,
    },
    include: {
      user: { select: { email: true, createdAt: true } },
      _count: { select: { orders: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(traders);
}
