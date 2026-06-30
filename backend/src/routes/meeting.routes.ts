import { Router } from "express";
import meetingController from "../controllers/meeting.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.post("/", asyncHandler(meetingController.createMeeting));

router.get("/", asyncHandler(meetingController.getMeetings));

router.get("/:id", asyncHandler(meetingController.getMeetingById));

router.put("/:id", asyncHandler(meetingController.updateMeeting));

router.delete("/:id", asyncHandler(meetingController.deleteMeeting));

export default router;