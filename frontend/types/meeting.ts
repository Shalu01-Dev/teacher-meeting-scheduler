export enum MeetingType {
  INTERVIEW = "interview",
  REVIEW = "review",
  OTHER = "other",
}

export enum MeetingStatus {
  UPCOMING = "upcoming",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

export interface Meeting {
  _id: string;
  title: string;
  description: string;
  teacherId: {
    _id: string;
    name: string;
  };
  candidateIds: {
    _id: string;
    name: string;
  }[];
  meetingType: MeetingType;
  startTime: string;
  endTime: string;
  meetLink?: string;
  googleEventId?: string;
  notes?: string;
  status: MeetingStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMeetingPayload {
  title: string;
  description: string;
  teacherId: string;
  candidateIds: string[];
  meetingType: MeetingType;
  startTime: string;
  endTime: string;
  meetLink?: string;
  notes?: string;
}

export interface UpdateMeetingPayload extends Partial<CreateMeetingPayload> {
  status?: MeetingStatus;
}
