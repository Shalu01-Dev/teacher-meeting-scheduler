import api from "@/lib/axios";

class UserService {
  async getUsers(role?: string) {
    const params = role ? { role } : {};
    const response = await api.get("/users", { params });
    return response.data;
  }

  async getProfile() {
    const response = await api.get("/users/profile");
    return response.data;
  }
}

export default new UserService();
