import { PrismaClient } from '../lib/generated/prisma';
export const db = globalThis.prisma || new PrismaClient();

if(process.env.NODE_ENV !== 'production') {
  globalThis.prisma = db;
}

//globalThis.prisma: This global variable ensures that the Prisma Client instance is reused across hot reloads in development. Without this, each time your application reloads, a new Prisma Client instance would be created, which can lead to issues like connection limits being exceeded.