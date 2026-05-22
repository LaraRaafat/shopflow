import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const traderId = searchParams.get("traderId");
  
  if (!traderId) {
    return NextResponse.json({ error: "traderId required" }, { status: 400 });
  }

  const orders = [
    {
      id: "order-1",
      orderNumber: "AMN-2024-001",
      status: "DELIVERED",
      totalEGP: 5400,
      isAvailable: true,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      items: [{ productName: "Air Max 270", brandName: "Nike", cartonsQty: 4 }],
    },
  ];
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { traderId, items } = body;

    if (!traderId || !items?.length) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const subtotal = items.reduce((sum: number) => sum + 950, 0);
    const newOrder = {
      id: "order-" + Date.now(),
      orderNumber: `AMN-${new Date().getFullYear()}-${Math.floor(Math.random() * 900000) + 100000}`,
      traderId,
      status: "PENDING",
      subtotal,
      shippingCost: 50,
      totalEGP: subtotal + 50,
      createdAt: new Date().toISOString(),
      items,
    };

    return NextResponse.json(newOrder, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}