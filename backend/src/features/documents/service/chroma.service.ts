import { getCollection } from "../../../platform/persistence/chroma.js";

export interface ChunkRecord {
  id: string;
  content: string;
  metadata: {
    userId: string;
    conversationId: string;
    versionId: string;
    documentName: string;
    version: number;
    page: number;
  };
}

const addChunks = async (records: ChunkRecord[]) => {
  if (records.length === 0) return;
  const col = await getCollection();
  await col.add({
    ids: records.map((r) => r.id),
    documents: records.map((r) => r.content),
    metadatas: records.map((r) => r.metadata),
  });
};

export interface ChromaHit {
  content: string;
  documentName: string;
  version: number;
  page: number | null;
}

const queryChunks = async (params: {
  conversationId: string;
  versionIds: string[];
  query: string;
  topK: number;
}): Promise<{ hit: ChromaHit; distance: number }[]> => {
  if (params.versionIds.length === 0) return [];
  const col = await getCollection();

  const result = await col.query({
    queryTexts: [params.query],
    nResults: params.topK,
    where: {
      $and: [
        { conversationId: params.conversationId },
        { versionId: { $in: params.versionIds } },
      ],
    },
  });

  const documents = result.documents[0] ?? [];
  const metadatas = result.metadatas[0] ?? [];
  const distances = result.distances?.[0] ?? [];

  return documents.map((content, i) => {
    const meta = metadatas[i] as Record<string, unknown>;
    return {
      hit: {
        content: content ?? "",
        documentName: String(meta?.documentName ?? ""),
        version: Number(meta?.version ?? 1),
        page: meta?.page != null ? Number(meta.page) : null,
      },
      distance: distances[i] ?? 1,
    };
  });
};

const deleteByVersions = async (versionIds: string[]) => {
  if (versionIds.length === 0) return;
  const col = await getCollection();
  await col.delete({ where: { versionId: { $in: versionIds } } });
};

const deleteByConversation = async (conversationId: string) => {
  const col = await getCollection();
  await col.delete({ where: { conversationId } });
};

export { addChunks, queryChunks, deleteByConversation, deleteByVersions };
