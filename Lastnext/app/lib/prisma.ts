// ./app/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

// Define types for global objects
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

// Main Prisma client for your Django-generated schema
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

// Cache client in development
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
