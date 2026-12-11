import { Router } from "express";
import { register, login, logout, me } from "./auth.controller.js";
import { asyncHandler } from "../../../shared/utils/asyncHandler.js";
import { verifyToken } from "../../../platform/security/auth.middleware.js";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.get("/logout", verifyToken, asyncHandler(logout));
router.get("/me", verifyToken, asyncHandler(me));

export default router;
