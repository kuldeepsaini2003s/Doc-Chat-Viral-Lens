import { generateAnswer } from "./groq.js";

const GENERAL_PROMPT = [
  "You are DocChat, a helpful assistant.",
  "The user's question is not answered by their uploaded documents, so answer from",
  "your own general knowledge. Be concise and clear. Do not invent facts about the",
  "user's personal documents.",
].join("\n");

export async function answerFromGeneralKnowledge(query: string) {
  const answer = await generateAnswer(GENERAL_PROMPT, query);
  return answer || "I'm not sure how to answer that.";
}
