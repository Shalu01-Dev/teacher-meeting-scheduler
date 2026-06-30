import api from "../lib/axios";
import { LoginPayload, RegisterPayload } from "../types/auth";

class AuthService {
  async register(data: RegisterPayload) {
    const response = await api.post("/auth/register", data);
    return response.data;
  }

  async login(data: LoginPayload) {
    const response = await api.post("/auth/login", data);
    return response.data;
  }
}

export default new AuthService();