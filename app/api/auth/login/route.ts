import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const demoUsers: Record<string, any> = {
      "admin@amoon.eg": {
        id: "admin-1",
        email: "admin@amoon.eg",
        role: "ADMIN",
        password: "admin@amoon2024",
      },
      "trader@demo.eg": {
        id: "trader-1",
        email: "trader@demo.eg",
        role: "TRADER",
        password: "trader123",
        trader: {
          id: "trader-1",
          fullName: "محمد أحمد",
          businessName: "محل أحمد للأحذية",
          tier: "GOLD",
          status: "APPROVED",
        },
      },
    };

    const user = demoUsers[email];
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        trader: user.trader,
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}