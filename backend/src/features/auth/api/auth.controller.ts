import { Request, Response } from "express";
import * as authService from "../service/auth.service.js";
import { validate } from "../../../shared/utils/validate.js";
import { credentialsSchema, registerSchema } from "../schemas/auth.schema.js";
import { sendData, sendMessage } from "../../../shared/utils/respond.js";
import { env } from "../../../platform/config/env.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: env.isProduction,
  path: "/",
};

const register = async (req: Request, res: Response) => {
  const { name, email, password } = validate(registerSchema, req.body);
  const data = await authService.register(name, email, password);
  return sendData(res.cookie("accessToken", data.token, COOKIE_OPTIONS), data, 201);
};

const login = async (req: Request, res: Response) => {
  const { email, password } = validate(credentialsSchema, req.body);
  const data = await authService.login(email, password);
  return sendData(res.cookie("accessToken", data.token, COOKIE_OPTIONS), data);
};

const logout = async (_req: Request, res: Response) => {
  res.clearCookie("accessToken", COOKIE_OPTIONS);
  return sendMessage(res, "Logged out");
};

const me = async (req: Request, res: Response) => {
  return sendData(res, { user: req.user });
};

export { register, login, logout, me };
