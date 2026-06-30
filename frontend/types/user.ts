export enum UserRole {
  TEACHER = "teacher",
  CANDIDATE = "candidate",
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  createdAt?: string;
  updatedAt?: string;
}