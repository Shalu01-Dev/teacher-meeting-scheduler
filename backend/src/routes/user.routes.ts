import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import authMiddleware from "../middlewares/auth.middleware";
import userController from "../controllers/user.controller";

const router = Router();

router.get("/", authMiddleware, asyncHandler(userController.getUsers));
router.get("/profile", authMiddleware, asyncHandler(userController.getProfile));

export default router;