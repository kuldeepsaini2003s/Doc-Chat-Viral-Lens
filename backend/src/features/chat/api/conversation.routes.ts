import { Router } from "express";
import { list, get, remove, upload as uploadController } from "./conversation.controller.js";
import { asyncHandler } from "../../../shared/utils/asyncHandler.js";
import { verifyToken } from "../../../platform/security/auth.middleware.js";
import { upload } from "../../../platform/security/upload.middleware.js";

const router = Router();

router.use(verifyToken);

router.get("/", asyncHandler(list));
router.get("/:id", asyncHandler(get));
router.delete("/:id", asyncHandler(remove));
router.post("/upload", upload.single("file"), asyncHandler(uploadController));

export default router;
