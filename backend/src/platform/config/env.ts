import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 4000,
  databaseUrl: process.env.DATABASE_URL as string,
  groqApiKey: process.env.GROQ_API_KEY as string,
  chromaUrl: process.env.CHROMA_URL || "http://localhost:8000",
  chatModel: process.env.CHAT_MODEL || "openai/gpt-oss-20b",
  jwtSecret: process.env.JWT_SECRET as string,
  accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY || "7d",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB || 25),
  isProduction: process.env.NODE_ENV === "production",
};
