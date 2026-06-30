import api from "@/lib/axios";

class MeetingService {
  async getMeetings() {
    const response = await api.get("/meetings");
    return response.data;
  }

  async getMeetingById(id: string) {
    const response = await api.get(`/meetings/${id}`);
    return response.data;
  }

  async createMeeting(data: any) {
    const response = await api.post("/meetings", data);
    return response.data;
  }

  async updateMeeting(id: string, data: any) {
    const response = await api.put(`/meetings/${id}`, data);
    return response.data;
  }

  async deleteMeeting(id: string) {
    const response = await api.delete(`/meetings/${id}`);
    return response.data;
  }
}

export default new MeetingService();