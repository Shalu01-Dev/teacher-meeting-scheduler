import Meeting from "../models/meeting.model";
import { IMeeting } from "../interfaces/meeting.interface";

class MeetingRepository {
  async createMeeting(data: IMeeting) {
    return await Meeting.create(data);
  }

  async getMeetings(userId: string, role: string) {
    let filter = {};

    if (role === "teacher") {
      filter = {
        teacherId: userId,
      };
    }

    if (role === "candidate") {
      filter = {
        candidateIds: userId,
      };
    }

    return await Meeting.find(filter)
      .populate("teacherId", "name email")
      .populate("candidateIds", "name email");
  }

  async getMeetingById(id: string) {
    return await Meeting.findById(id)
      .populate("teacherId", "name email")
      .populate("candidateIds", "name email");
  }

  async updateMeeting(id: string, data: Partial<IMeeting>) {
    return await Meeting.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  async deleteMeeting(id: string) {
    return await Meeting.findByIdAndDelete(id);
  }
}

export default new MeetingRepository();