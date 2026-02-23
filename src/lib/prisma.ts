import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Mock PrismaClient for build-time
class MockPrismaClient {
  constructor() {
    return new Proxy(this, {
      get: (target, prop) => {
        if (prop === '$connect' || prop === '$disconnect') {
          return () => Promise.resolve();
        }
        return new Proxy({}, {
          get: () => () => Promise.resolve([]),
        });
      },
    });
  }
}

const createPrismaClient = () => {
  // During build or when no DATABASE_URL, return a mock client
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL === '') {
    console.log('Using mock PrismaClient for build/development');
    return new MockPrismaClient() as unknown as PrismaClient;
  }
  return new PrismaClient();
};

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
