import { PrismaClient } from "@prisma/client";

const databaseUrl = process.env.DATABASE_URL ?? "file:./dev.db";
process.env.DATABASE_URL = databaseUrl;

const globalForPrisma = globalThis as unknown as { agentforgePrisma?: PrismaClient };
export const agentforgePrisma = globalForPrisma.agentforgePrisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.agentforgePrisma = agentforgePrisma;
