import { SignOptions } from "jsonwebtoken";
import { StringValue } from "ms";

export const JWT_CONFIG: {
  secret: string;
  expiresIn: SignOptions["expiresIn"];
} = {
  secret: process.env.JWT_SECRET || "teacherMeetingScheduler",
  expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as StringValue,
};