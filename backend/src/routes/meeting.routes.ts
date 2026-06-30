import { Router } from "express";
import meetingController from "../controllers/meeting.controller";
import { asyncHandler } from "../utils/asyncHandler";
import authMiddleware from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();

router.get(
    "/",
    authMiddleware,
    meetingController.getMeetings
);

router.get(
    "/:id",
    authMiddleware,
    meetingController.getMeetingById
);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("teacher"),
    meetingController.createMeeting
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("teacher"),
    meetingController.updateMeeting
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("teacher"),
    meetingController.deleteMeeting
);

export default router;