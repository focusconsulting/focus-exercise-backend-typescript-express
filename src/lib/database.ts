import { PrismaClient } from '@prisma/client';

// Create a singleton instance of PrismaClient
class Database {
    private static instance: PrismaClient;

    static getInstance(): PrismaClient {
        if (!Database.instance) {
            Database.instance = new PrismaClient();
        }
        return Database.instance;
    }
}

export const prisma = Database.getInstance();