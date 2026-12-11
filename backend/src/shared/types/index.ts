export type AnswerKind = "canned" | "grounded" | "general";

export interface Citation {
  documentName: string;
  version: number;
  page: number | null;
}

export interface RetrievedChunk {
  content: string;
  page: number | null;
  documentName: string;
  version: number;
  similarity: number;
}

export interface AnswerResult {
  answer: string;
  citations: Citation[];
  kind: AnswerKind;
}
