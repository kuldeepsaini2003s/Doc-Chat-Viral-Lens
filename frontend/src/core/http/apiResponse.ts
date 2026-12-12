import type { ZodType } from "zod";
import { validateServerData } from "@/core/validation";

export function unwrapData<Data>(schema: ZodType<Data>, payload: unknown): Data {
  const envelope = payload as { data?: unknown } | null;
  const inner =
    envelope && typeof envelope === "object" && "data" in envelope ? envelope.data : payload;
  return validateServerData(schema, inner);
}
