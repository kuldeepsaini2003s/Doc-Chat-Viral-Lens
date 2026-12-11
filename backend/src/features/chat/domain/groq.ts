import Groq from "groq-sdk";
import { env } from "../../../platform/config/env.js";

const groq = new Groq({ apiKey: env.groqApiKey });

const generateAnswer = async (systemPrompt: string, userPrompt: string) => {
  const response = await groq.chat.completions.create({
    model: env.chatModel,
    max_tokens: 1024,
    temperature: 0,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  return response.choices[0]?.message?.content?.trim() ?? "";
};

export { generateAnswer };
