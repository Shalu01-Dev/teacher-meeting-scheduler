import { Router } from "express";
import meetingController from "../controllers/meeting.controller";
import { asyncHandler } from "../utils/asyncHandler";
import authMiddleware from "../middlewares/auth.middleware";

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
    meetingController.createMeeting
);

router.put(
    "/:id",
    authMiddleware,
    meetingController.updateMeeting
);

router.delete(
    "/:id",
    authMiddleware,
    meetingController.deleteMeeting
);

export default router;