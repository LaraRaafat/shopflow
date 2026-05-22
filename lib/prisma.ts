let _prisma: any = null;

export function getPrisma() {
  if (!_prisma) {
    try {
      // @ts-ignore — client generated at runtime via `npx prisma generate`
      const { PrismaClient } = require("@prisma/client");
      const globalForPrisma = globalThis as any;
      _prisma = globalForPrisma.prisma ?? new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
      });
      if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = _prisma;
    } catch {
      // Prisma client not yet generated — will be available after `npx prisma generate`
      console.warn("Prisma client not available. Run: npx prisma generate");
      return null;
    }
  }
  return _prisma;
}

// Proxy that defers to runtime client
export const prisma: any = new Proxy({}, {
  get(_target, prop) {
    const client = getPrisma();
    if (!client) throw new Error("Database not available. Run `npx prisma generate` first.");
    return client[prop];
  }
});
