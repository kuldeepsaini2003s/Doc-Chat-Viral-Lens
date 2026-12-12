"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { rootStore } from "@/core/store";
import { queryClient } from "@/core/query";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={rootStore}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );
}
