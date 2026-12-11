import { env } from "./env.js";
import { logger } from "../logger.js";
import { getCollection } from "../persistence/chroma.js";

export const runStartupChecks = async () => {
  const missing: string[] = [];
  if (!env.databaseUrl) missing.push("DATABASE_URL");
  if (!env.groqApiKey) missing.push("GROQ_API_KEY");
  if (!env.jwtSecret) missing.push("JWT_SECRET");

  if (missing.length > 0) {
    logger.error(`Missing required env vars: ${missing.join(", ")}`);
    logger.error("Copy .env.example to backend/.env and fill these in.");
    process.exit(1);
  }

  try {
    await getCollection();
    logger.info("Connected to ChromaDB");
  } catch {
    logger.error(
      `Could not reach ChromaDB at ${env.chromaUrl}. Start it with: chroma run --path ./chroma-data`,
    );
  }
};
