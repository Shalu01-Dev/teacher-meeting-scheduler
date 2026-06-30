import { Types } from "mongoose";

export enum MeetingType {
  INTERVIEW = "Interview",
  TECHNICAL_ASSESSMENT = "Technical Assessment",
  TRAINING = "Training",
  CLASSROOM = "Classroom",
  MENTORSHIP = "Mentorship",
  MOCK_INTERVIEW = "Mock Interview",
  GROUP_DISCUSSION = "Group Discussion",
}

export enum MeetingStatus {
  UPCOMING = "Upcoming",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled",
}

export interface IMeeting {
  title: string;
  description?: string;

  teacherId: Types.ObjectId;

  candidateIds: Types.ObjectId[];

  meetingType: MeetingType;

  startTime: Date;

  endTime: Date;

  meetLink?: string;

  googleEventId?: string;

  notes?: string;

  status: MeetingStatus;
}