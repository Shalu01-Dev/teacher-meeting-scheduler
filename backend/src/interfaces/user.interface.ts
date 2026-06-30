import { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "teacher" | "candidate";
  profileImage?: string;
  googleId?: string;
  authProvider: "local" | "google";
  lastLogin?: Date;
}