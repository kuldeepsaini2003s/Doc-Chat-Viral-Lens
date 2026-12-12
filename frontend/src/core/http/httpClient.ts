import axios from "axios";
import { environment } from "@/core/config";
import { attachErrorHandling } from "@/core/http/httpInterceptors";

export const httpClient = axios.create({
  baseURL: environment.apiBaseUrl,
  timeout: 30000,
  withCredentials: true,
});

attachErrorHandling(httpClient);
