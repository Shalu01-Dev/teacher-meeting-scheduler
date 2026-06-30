import { Router } from "express";
import { healthCheck } from "../controllers/health.controller";
import userRoutes from "./user.routes";
import meetingRoutes from "./meeting.routes";

const router = Router();

router.get("/health", healthCheck);

router.use("/users", userRoutes);

router.use("/meetings", meetingRoutes);
export default router;