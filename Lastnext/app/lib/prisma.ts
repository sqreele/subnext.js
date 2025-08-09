// ./app/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

let prismaClientSingleton: PrismaClient | undefined;

export function getPrisma(): PrismaClient {
  if (prismaClientSingleton) {
    return prismaClientSingleton;
  }

  // In development, reuse the global instance to prevent exhausting DB connections
  const globalWithPrisma = global as unknown as { prisma?: PrismaClient };

  if (!globalWithPrisma.prisma) {
    // Optional: provide a clearer error when DATABASE_URL is not set
    if (!process.env.DATABASE_URL) {
      throw new Error(
        'DATABASE_URL is not set. Set it in your environment or .env before using Prisma.'
      );
    }

    globalWithPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
  }

  prismaClientSingleton = globalWithPrisma.prisma;
  return prismaClientSingleton;
}
