export interface IUser {
  _id?: string;
  name: string;
  email: string;
  role: "teacher" | "candidate";
  profileImage?: string;
}