const CAPABILITIES_REPLY = [
  "I'm DocChat. Upload your PDFs and ask questions about them, and I'll answer",
  "from what's actually in your files, showing the document, version and page each",
  "answer came from. I can also handle general questions, but for anything about",
  "your documents, upload them first and ask away.",
].join(" ");

const GREETING_REPLY =
  "Hi! Upload a PDF and ask me anything about it, or ask a general question to get started.";

const GREETING_PATTERN = /^(hi|hey|hello|yo|hiya|good (morning|evening|afternoon))\b/i;
const CAPABILITY_PATTERN = /(what can you do|who are you|what are you|how do you work|help me|what is this)/i;

export function matchCannedAnswer(query: string): string | null {
  const text = query.trim().toLowerCase();
  if (GREETING_PATTERN.test(text)) return GREETING_REPLY;
  if (CAPABILITY_PATTERN.test(text)) return CAPABILITIES_REPLY;
  return null;
}
