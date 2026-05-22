import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const methods = await (prisma as any).shippingMethod.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(methods);
}

export async function POST(req: NextRequest) {
  try {
    const { name, nameAr, description, priceEGP, estimatedDays } = await req.json();
    if (!name || !nameAr || priceEGP === undefined || !estimatedDays)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const method = await (prisma as any).shippingMethod.create({
      data: { name, nameAr, description, priceEGP: Number(priceEGP), estimatedDays },
    });
    return NextResponse.json(method, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
