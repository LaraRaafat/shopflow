import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const brands = await prisma.brand.findMany({
      include: {
        products: {
          select: {
            pairsPerCarton: true,
            sizes: true,
          },
          take: 1,
        },
        _count: {
          select: { products: true },
        },
      },
      where: { isActive: true },
    });

    const formattedBrands = brands.map((brand: any) => {
      const firstProduct = brand.products[0];
      const carton = firstProduct?.pairsPerCarton || 12;
      
      let sizes = "40 - 45";
      if (firstProduct?.sizes) {
        try {
          const parsedSizes = JSON.parse(firstProduct.sizes);
          if (Array.isArray(parsedSizes) && parsedSizes.length > 0) {
            sizes = parsedSizes.join(" - ");
          }
        } catch (e) {
          console.error("Error parsing sizes:", e);
          sizes = firstProduct.sizes?.toString() || "40 - 45";
        }
      }

      let badge = "Popular";
      if (brand._count.products > 100) badge = "Best Seller";
      else if (brand._count.products > 75) badge = "Trending";
      else if (brand._count.products > 50) badge = "Premium";

      // ✅ استخدم logoUrl من DB أو placeholder
      const imageUrl = 
        brand.logoUrl ||
        `https://ui-avatars.com/api/?name=${brand.name}&background=CF1F27&color=fff&size=220&bold=true`;

      return {
        id: brand.id,
        name: brand.name,
        products: brand._count.products,
        slug: brand.slug || brand.name.toLowerCase(),
        image: imageUrl,
        carton: `${carton} Pairs`,
        size: sizes,
        badge: badge,
        colors: getColorsByBrand(brand.name),
      };
    });

    return NextResponse.json(formattedBrands);
  } catch (error) {
    console.error("Brands API error:", error);
    return NextResponse.json(
      { 
        error: "Failed to fetch brands", 
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}

function getColorsByBrand(brandName: string): string[] {
  const colorMap: Record<string, string[]> = {
    NIKE: ["#6d28d9", "#eab308", "#ec4899", "#000000"],
    ADIDAS: ["#ff4fa3", "#ffffff", "#111111", "#facc15"],
    PUMA: ["#8b5cf6", "#c084fc", "#000000", "#ffffff"],
    "NEW BALANCE": ["#2563eb", "#93c5fd", "#ffffff", "#111111"],
    TEST: ["#d60000", "#ffffff", "#111111", "#cccccc"],
  };
  
  return colorMap[brandName] || ["#d60000", "#ffffff", "#111111", "#cccccc"];
}