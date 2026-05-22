import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/tiers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const traderId = searchParams.get("traderId");

  const orders = await (prisma as any).order.findMany({
    where: {
      status: status ? (status as any) : undefined,
      traderId: traderId || undefined,
    },
    include: {
      trader: { select: { fullName: true, businessName: true, tier: true } },
      items: { include: { product: { include: { brand: true } } } },
      shippingMethod: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { traderId, shippingMethodId, shippingAddress, items, adminNotes, createdByAdminId } = body;

    const trader = await (prisma as any).trader.findUnique({ where: { id: traderId } });
    if (!trader) return NextResponse.json({ error: "Trader not found" }, { status: 404 });

    const shipping = shippingMethodId
      ? await (prisma as any).shippingMethod.findUnique({ where: { id: shippingMethodId } })
      : null;

    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await (prisma as any).product.findUnique({
        where: { id: item.productId }, include: { brand: true },
      });
      if (!product) continue;
      let price = product.silverPrice;
      if (trader.tier === "GOLD") price = product.goldPrice;
      if (trader.tier === "PREMIUM") price = product.premiumPrice;
      const lineTotal = price * item.cartonsQty;
      subtotal += lineTotal;
      orderItems.push({
        productId: product.id,
        productName: product.name,
        brandName: product.brand.name,
        pricePerCarton: price,
        cartonsQty: item.cartonsQty,
        subtotal: lineTotal,
      });
    }

    const shippingCost = shipping?.priceEGP ?? 0;
    const order = await (prisma as any).order.create({
      data: {
        orderNumber: generateOrderNumber(),
        traderId,
        createdByAdminId: createdByAdminId || null,
        shippingMethodId: shippingMethodId || null,
        shippingAddress: JSON.stringify(shippingAddress || {}),
        subtotal,
        shippingCost,
        totalEGP: subtotal + shippingCost,
        adminNotes: adminNotes || null,
        status: "CONFIRMED", // admin-created orders auto-confirmed
        items: { create: orderItems },
      },
      include: { items: true, shippingMethod: true, trader: true },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
