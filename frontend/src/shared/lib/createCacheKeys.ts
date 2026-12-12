import type { QueryKey } from "@tanstack/react-query";

export function createCacheKeys<Namespace extends string>(namespace: Namespace) {
  return {
    everything: [namespace] as const satisfies QueryKey,
    list: (scope?: unknown) => [namespace, "list", scope] as const satisfies QueryKey,
    one: (id: unknown) => [namespace, "one", id] as const satisfies QueryKey,
  };
}
