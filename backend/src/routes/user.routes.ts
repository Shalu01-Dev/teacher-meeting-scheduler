import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import userController from "../controllers/user.controller";

const router = Router();

router.get("/", asyncHandler(userController.getUsers));

export default router;