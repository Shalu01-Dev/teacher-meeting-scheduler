import api from "./api";
import { ApiResponse } from "@/types/api";
import { IMeeting } from "@/types/meeting";

export const getMeetings = async (): Promise<ApiResponse<IMeeting[]>> => {
  const response = await api.get("/meetings");
  return response.data;
};

export const createMeeting = async (
  data: IMeeting
): Promise<ApiResponse<IMeeting>> => {
  const response = await api.post("/meetings", data);
  return response.data;
};

export const getMeetingById = async (
  id: string
): Promise<ApiResponse<IMeeting>> => {
  const response = await api.get(`/meetings/${id}`);
  return response.data;
};

export const updateMeeting = async (
  id: string,
  data: IMeeting
): Promise<ApiResponse<IMeeting>> => {
  const response = await api.put(`/meetings/${id}`, data);
  return response.data;
};

export const deleteMeeting = async (
  id: string
): Promise<ApiResponse<IMeeting>> => {
  const response = await api.delete(`/meetings/${id}`);
  return response.data;
};