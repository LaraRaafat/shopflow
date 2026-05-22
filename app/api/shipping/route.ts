import { NextResponse } from "next/server";

export async function GET() {
  const methods = [
    { id: "1", name: "Standard", nameAr: "عادي", priceEGP: 50, estimatedDays: "5-7 days", isActive: true },
    { id: "2", name: "Express", nameAr: "سريع", priceEGP: 120, estimatedDays: "2-3 days", isActive: true },
    { id: "3", name: "Same Day", nameAr: "يوم واحد", priceEGP: 200, estimatedDays: "Same day", isActive: true },
    { id: "4", name: "Pickup", nameAr: "استلام", priceEGP: 0, estimatedDays: "Instant", isActive: true },
  ];
  return NextResponse.json(methods);
}