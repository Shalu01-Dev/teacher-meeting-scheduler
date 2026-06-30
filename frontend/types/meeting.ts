export interface IMeeting {
  _id?: string;
  title: string;
  description: string;
  meetingType: string;
  date: string;
  startTime: string;
  endTime: string;
  candidates: string[];
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}