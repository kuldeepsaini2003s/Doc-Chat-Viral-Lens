import { prisma } from "../../../platform/persistence/prisma.js";
import { queryChunks } from "./chroma.service.js";
import { MIN_SIMILARITY, RETRIEVAL_TOP_K } from "../../../platform/config/constants.js";
import { RetrievedChunk } from "../../../shared/types/index.js";

const retrieveChunks = async (
  conversationId: string,
  query: string
): Promise<RetrievedChunk[]> => {
  const versions = await prisma.documentVersion.findMany({
    where: { status: "ready", document: { conversationId } },
    orderBy: [{ documentId: "asc" }, { version: "desc" }],
    distinct: ["documentId"],
    select: { id: true },
  });

  const versionIds = versions.map((v) => v.id);
  if (versionIds.length === 0) return [];

  const results = await queryChunks({
    conversationId,
    versionIds,
    query,
    topK: RETRIEVAL_TOP_K,
  });

  return results
    .map(({ hit, distance }) => ({
      content: hit.content,
      page: hit.page,
      documentName: hit.documentName,
      version: hit.version,
      similarity: 1 - distance,
    }))
    .filter((chunk) => chunk.similarity >= MIN_SIMILARITY);
};

export { retrieveChunks };
