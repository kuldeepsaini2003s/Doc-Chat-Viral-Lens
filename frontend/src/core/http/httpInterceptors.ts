import { AxiosError } from "axios";
import type { AxiosInstance } from "axios";
import { AppError } from "@/core/error-handling";

function asAppError(error: AxiosError): AppError {
  const responseBody = error.response?.data as { message?: string } | undefined;
  const serverMessage = responseBody?.message ?? "Request failed";
  return new AppError("network", serverMessage);
}

export function attachErrorHandling(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => Promise.reject(asAppError(error)),
  );
}
