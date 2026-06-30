export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: "teacher" | "candidate";
}

export interface LoginPayload {
  email: string;
  password: string;
}