import { generateAnswer } from "./groq.js";
import { NO_ANSWER } from "../../../platform/config/constants.js";
import { Citation, RetrievedChunk } from "../../../shared/types/index.js";

const GROUNDED_PROMPT = [
  "You answer questions strictly from the provided document excerpts.",
  "Rules:",
  "- Use only the excerpts below. Never use outside knowledge or assumptions.",
  `- If the excerpts do not contain the answer, reply exactly: "${NO_ANSWER}"`,
  "- Cite the sources you used with [n] markers that match the excerpt numbers.",
  "- Be concise and quote figures and terms exactly as written.",
].join("\n");

function citationsFrom(answer: string, chunks: RetrievedChunk[]): Citation[] {
  const used = new Set<number>();
  for (const match of answer.matchAll(/\[(\d+)\]/g)) {
    used.add(Number(match[1]));
  }

  const indexes = used.size > 0 ? [...used] : chunks.map((_, index) => index + 1);

  return indexes
    .map((position) => chunks[position - 1])
    .filter((chunk): chunk is RetrievedChunk => Boolean(chunk))
    .map((chunk) => ({
      documentName: chunk.documentName,
      version: chunk.version,
      page: chunk.page,
    }));
}

export async function answerFromDocuments(query: string, chunks: RetrievedChunk[]) {
  const context = chunks
    .map(
      (chunk, index) =>
        `[${index + 1}] (${chunk.documentName}, p.${chunk.page ?? "?"})\n${chunk.content}`,
    )
    .join("\n\n");

  const answer = await generateAnswer(GROUNDED_PROMPT, `Excerpts:\n\n${context}\n\nQuestion: ${query}`);
  const foundInDocuments = Boolean(answer) && !answer.startsWith(NO_ANSWER);

  return {
    answer: answer || NO_ANSWER,
    citations: foundInDocuments ? citationsFrom(answer, chunks) : [],
    foundInDocuments,
  };
}
