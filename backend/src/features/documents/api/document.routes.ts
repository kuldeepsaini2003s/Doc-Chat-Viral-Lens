import { Router } from "express";
import { remove } from "./document.controller.js";
import { asyncHandler } from "../../../shared/utils/asyncHandler.js";
import { verifyToken } from "../../../platform/security/auth.middleware.js";

const router = Router();

router.use(verifyToken);
router.delete("/:id", asyncHandler(remove));

export default router;
