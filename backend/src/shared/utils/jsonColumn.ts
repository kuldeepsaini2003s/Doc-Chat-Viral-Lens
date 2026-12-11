import { Prisma } from "@prisma/client";

export function toJsonColumn(value: unknown): Prisma.InputJsonValue {
  return value as Prisma.InputJsonValue;
}

export function fromJsonColumn<Value>(value: Prisma.JsonValue | null, fallback: Value): Value {
  return value === null ? fallback : (value as Value);
}
