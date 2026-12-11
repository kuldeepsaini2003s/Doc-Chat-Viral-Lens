import { PrismaClient } from "@prisma/client";
import { logger } from "../logger.js";

export const prisma = new PrismaClient();

const connectDB = async () => {
  try {
    await prisma.$connect();
    logger.info("Connected to Postgres");
  } catch (error) {
    logger.error("Error while connecting Postgres", error);
    throw error;
  }
};

export default connectDB;
