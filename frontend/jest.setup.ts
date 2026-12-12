import "@testing-library/jest-dom";
import { randomUUID } from "node:crypto";

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.assign(globalThis, {
  IntersectionObserver: globalThis.IntersectionObserver ?? NoopObserver,
  ResizeObserver: globalThis.ResizeObserver ?? NoopObserver,
});

if (typeof globalThis.crypto?.randomUUID !== "function") {
  Object.defineProperty(globalThis, "crypto", {
    value: { ...globalThis.crypto, randomUUID },
    configurable: true,
  });
}
