import { Router } from "express";
import { ask } from "./chat.controller.js";
import { asyncHandler } from "../../../shared/utils/asyncHandler.js";
import { verifyToken } from "../../../platform/security/auth.middleware.js";

const router = Router();

router.use(verifyToken);

router.post("/ask", asyncHandler(ask));

export default router;
