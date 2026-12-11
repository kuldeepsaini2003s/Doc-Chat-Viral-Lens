import { randomUUID } from "node:crypto";
import { prisma } from "../../../platform/persistence/prisma.js";
import { addChunks, ChunkRecord } from "./chroma.service.js";
import { chunkPages, parsePdf } from "./pdf.service.js";

const ingestDocument = async (
  conversationId: string,
  userId: string,
  fileName: string,
  fileBuffer: Buffer
) => {
  const pages = await parsePdf(fileBuffer);
  const chunks = chunkPages(pages);

  if (chunks.length === 0) {
    throw { status: 422, message: "Could not read any text from this PDF" };
  }

  const existing = await prisma.document.findFirst({
    where: { conversationId, name: fileName },
    include: { versions: { orderBy: { version: "desc" }, take: 1 } },
  });

  const document =
    existing ??
    (await prisma.document.create({ data: { conversationId, name: fileName } }));

  const nextVersion = (existing?.versions[0]?.version ?? 0) + 1;

  const version = await prisma.documentVersion.create({
    data: {
      documentId: document.id,
      version: nextVersion,
      pageCount: pages.length,
      chunkCount: chunks.length,
      status: "processing",
    },
  });

  try {
    const records: ChunkRecord[] = chunks.map((chunk) => ({
      id: randomUUID(),
      content: chunk.content,
      metadata: {
        userId,
        conversationId,
        versionId: version.id,
        documentName: document.name,
        version: nextVersion,
        page: chunk.page,
      },
    }));

    await addChunks(records);

    await prisma.documentVersion.update({
      where: { id: version.id },
      data: { status: "ready" },
    });
  } catch (error) {
    await prisma.documentVersion.update({
      where: { id: version.id },
      data: { status: "failed" },
    });
    throw error;
  }

  return {
    documentName: document.name,
    version: nextVersion,
    chunkCount: chunks.length,
  };
};

export { ingestDocument };
