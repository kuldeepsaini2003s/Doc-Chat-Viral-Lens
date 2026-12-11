import { ChromaClient, Collection } from "chromadb";
import { env } from "../config/env.js";

const COLLECTION_NAME = "document_chunks";

const url = new URL(env.chromaUrl);
const client = new ChromaClient({
  host: url.hostname,
  port: Number(url.port) || (url.protocol === "https:" ? 443 : 80),
  ssl: url.protocol === "https:",
});

let collection: Collection | null = null;

export const getCollection = async (): Promise<Collection> => {
  if (!collection) {
    collection = await client.getOrCreateCollection({
      name: COLLECTION_NAME,
      configuration: { hnsw: { space: "cosine" } },
    });
  }
  return collection;
};
