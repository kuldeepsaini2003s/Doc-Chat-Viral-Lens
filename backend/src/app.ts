import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./platform/config/env.js";
import { errorHandler } from "./platform/web/error.middleware.js";
import { apiLimiter, authLimiter } from "./platform/security/rateLimit.js";
import { authRouter } from "./features/auth/index.js";
import { conversationRouter, chatRouter } from "./features/chat/index.js";
import { documentRouter } from "./features/documents/index.js";

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    credentials: true,
    origin: env.corsOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api/users", authLimiter, authRouter);
app.use("/api/conversations", apiLimiter, conversationRouter);
app.use("/api/chat", apiLimiter, chatRouter);
app.use("/api/documents", apiLimiter, documentRouter);

app.get("/", (_req, res) => {
  res.send("DocChat server started");
});

app.use(errorHandler);

export { app };
