import { z } from "zod";
import { httpClient, unwrapData } from "@/core/http";
import { signedInUserSchema } from "@/features/auth/schemas/authSchemas";
import type { Credentials, RegisterInput, SignedInUser } from "@/features/auth/schemas/authSchemas";

const ENDPOINTS = {
  register: "/api/users/register",
  login: "/api/users/login",
  logout: "/api/users/logout",
  me: "/api/users/me",
};

const sessionSchema = z.object({ user: signedInUserSchema });

export async function fetchSession(): Promise<SignedInUser> {
  const response = await httpClient.get(ENDPOINTS.me);
  return unwrapData(sessionSchema, response.data).user;
}

export async function registerUser(input: RegisterInput): Promise<SignedInUser> {
  const response = await httpClient.post(ENDPOINTS.register, input);
  return unwrapData(sessionSchema, response.data).user;
}

export async function loginUser(credentials: Credentials): Promise<SignedInUser> {
  const response = await httpClient.post(ENDPOINTS.login, credentials);
  return unwrapData(sessionSchema, response.data).user;
}

export async function logoutUser(): Promise<void> {
  await httpClient.get(ENDPOINTS.logout);
}
