import { createCacheKeys } from "@/shared/lib/createCacheKeys";

describe("createCacheKeys", () => {
  const keys = createCacheKeys("conversations");

  it("builds a stable namespace key", () => {
    expect(keys.everything).toEqual(["conversations"]);
  });

  it("builds a list key with an optional scope", () => {
    expect(keys.list()).toEqual(["conversations", "list", undefined]);
    expect(keys.list("mine")).toEqual(["conversations", "list", "mine"]);
  });

  it("builds a single-item key from an id", () => {
    expect(keys.one("abc")).toEqual(["conversations", "one", "abc"]);
  });
});
