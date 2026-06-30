import { IMeeting } from "../interfaces/meeting.interface";
import meetingRepository from "../repositories/meeting.repository";

class MeetingService {
  async createMeeting(data: IMeeting) {
    if (new Date(data.startTime) >= new Date(data.endTime)) {
      throw new Error("Start time must be before end time.");
    }

    return await meetingRepository.createMeeting(data);
  }

  async getMeetings(userId: string, role: string){
    return await meetingRepository.getMeetings(userId, role);
  }

  async getMeetingById(id: string) {
    const meeting = await meetingRepository.getMeetingById(id);

    if (!meeting) {
      throw new Error("Meeting not found.");
    }

    return meeting;
  }

  async updateMeeting(id: string, data: Partial<IMeeting>) {
    if (
      data.startTime &&
      data.endTime &&
      new Date(data.startTime) >= new Date(data.endTime)
    ) {
      throw new Error("Start time must be before end time.");
    }

    const meeting = await meetingRepository.updateMeeting(id, data);

    if (!meeting) {
      throw new Error("Meeting not found.");
    }

    return meeting;
  }

  async deleteMeeting(id: string) {
    const meeting = await meetingRepository.deleteMeeting(id);

    if (!meeting) {
      throw new Error("Meeting not found.");
    }

    return meeting;
  }
}

export default new MeetingService();