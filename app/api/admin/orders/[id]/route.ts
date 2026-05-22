import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const model = req.nextUrl.pathname.includes("/orders/") ? "order"
                : req.nextUrl.pathname.includes("/shipping/") ? "shippingMethod"
                : "trader";
    const result = await (prisma as any)[model].update({ where: { id }, data: body });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const model = req.nextUrl.pathname.includes("/orders/") ? "order"
                : req.nextUrl.pathname.includes("/shipping/") ? "shippingMethod"
                : "trader";
    await (prisma as any)[model].delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
