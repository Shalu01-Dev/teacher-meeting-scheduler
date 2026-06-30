import { Request, Response } from "express";
import meetingService from "../services/meeting.service";
import { StatusCodes } from "http-status-codes";

class MeetingController {
  async createMeeting(req: Request, res: Response) {
    const meeting = await meetingService.createMeeting(req.body);

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Meeting created successfully.",
      data: meeting,
    });
  }

  async getMeetings(req: Request, res: Response) {
    const meetings = await meetingService.getMeetings();

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Meetings fetched successfully.",
      data: meetings,
    });
  }

  async getMeetingById(req: Request, res: Response) {
    const id = req.params.id as string;

    const meeting = await meetingService.getMeetingById(id);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Meeting fetched successfully.",
      data: meeting,
    });
  }

  async updateMeeting(req: Request, res: Response) {
    const id = req.params.id as string;

    const meeting = await meetingService.updateMeeting(id, req.body);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Meeting updated successfully.",
      data: meeting,
    });
  }

  async deleteMeeting(req: Request, res: Response) {
    const id = req.params.id as string;

    await meetingService.deleteMeeting(id);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Meeting deleted successfully.",
    });
  }
}

export default new MeetingController();