import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { email, password, fullName, businessName, phone, city } = await req.json();
    if (!email || !password || !fullName || !businessName || !phone)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const existing = await (prisma as any).user.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await (prisma as any).user.create({
      data: {
        email, passwordHash, role: "TRADER",
        trader: { create: { fullName, businessName, phone, city: city || "Cairo" } },
      },
    });

    return NextResponse.json({ message: "Registration successful. Awaiting admin approval.", userId: user.id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
