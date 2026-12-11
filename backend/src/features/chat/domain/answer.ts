import { retrieveChunks } from "../../documents/index.js";
import { matchCannedAnswer } from "./cannedAnswers.js";
import { answerFromDocuments } from "./groundedAnswer.js";
import { answerFromGeneralKnowledge } from "./generalAnswer.js";
import { AnswerResult } from "../../../shared/types/index.js";

const answerQuestion = async (
  conversationId: string,
  query: string,
): Promise<AnswerResult> => {
  const canned = matchCannedAnswer(query);
  if (canned) {
    return { answer: canned, citations: [], kind: "canned" };
  }

  const chunks = await retrieveChunks(conversationId, query);

  if (chunks.length > 0) {
    const grounded = await answerFromDocuments(query, chunks);
    if (grounded.foundInDocuments) {
      return { answer: grounded.answer, citations: grounded.citations, kind: "grounded" };
    }
  }

  const answer = await answerFromGeneralKnowledge(query);
  return { answer, citations: [], kind: "general" };
};

export { answerQuestion };
