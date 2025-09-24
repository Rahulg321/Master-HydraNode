import { PrismaClient } from "@prisma/client";

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: ["info"],
  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const db = globalThis.prismaGlobal ?? prismaClientSingleton();

export default db;

// Re-export Prisma types for use in other packages
export * from "@prisma/client";

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = db;
