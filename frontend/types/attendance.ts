export interface IAttendance {
  _id?: string;
  meetingId: string;
  candidateId: string;
  joinTime?: string;
  leaveTime?: string;
  duration?: number;
  status: "Present" | "Late" | "Absent" | "Left Early";
}