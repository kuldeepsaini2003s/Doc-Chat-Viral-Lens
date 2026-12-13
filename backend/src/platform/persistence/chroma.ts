import { ChromaClient, Collection } from "chromadb";
import { DefaultEmbeddingFunction } from "@chroma-core/default-embed";
import { env } from "../config/env.js";

const COLLECTION_NAME = "document_chunks";

const url = new URL(env.chromaUrl);
const client = new ChromaClient({
  host: url.hostname,
  port: Number(url.port) || (url.protocol === "https:" ? 443 : 80),
  ssl: url.protocol === "https:",
});

const embeddingFunction = new DefaultEmbeddingFunction();

let collection: Collection | null = null;

export const getCollection = async (): Promise<Collection> => {
  if (!collection) {
    collection = await client.getOrCreateCollection({
      name: COLLECTION_NAME,
      embeddingFunction,
      configuration: { hnsw: { space: "cosine" } },
    });
  }
  return collection;
};
