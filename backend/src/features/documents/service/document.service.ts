import { prisma } from "../../../platform/persistence/prisma.js";
import { deleteByVersions } from "./chroma.service.js";

const deleteDocument = async (userId: string, documentId: string) => {
  const document = await prisma.document.findFirst({
    where: { id: documentId, conversation: { userId } },
    include: { versions: { select: { id: true } } },
  });

  if (!document) {
    throw { status: 404, message: "Document not found" };
  }

  await deleteByVersions(document.versions.map((version) => version.id));
  await prisma.document.delete({ where: { id: document.id } });
};

export { deleteDocument };
