import { readErrorMessage } from "@/shared/lib/errorMessage";

describe("readErrorMessage", () => {
  it("returns the message from an Error", () => {
    expect(readErrorMessage(new Error("boom"), "fallback")).toBe("boom");
  });

  it("returns the fallback for a non-Error value", () => {
    expect(readErrorMessage("oops", "fallback")).toBe("fallback");
    expect(readErrorMessage(null, "fallback")).toBe("fallback");
  });
});
