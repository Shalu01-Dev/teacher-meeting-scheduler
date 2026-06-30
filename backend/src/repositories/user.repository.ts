import User from "../models/user.model";

class UserRepository {
  async getAllUsers(role?: "teacher" | "candidate") {
    const query = role ? { role } : {};
    return await User.find(query).select("-password");
  }

  async getUserById(id: string) {
    return await User.findById(id).select("-password");
  }
}

export default new UserRepository();