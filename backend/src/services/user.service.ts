import userRepository from "../repositories/user.repository";

class UserService {
  async getAllUsers(role?: "teacher" | "candidate") {
    return await userRepository.getAllUsers(role);
  }

  async getUserById(id: string) {
    const user = await userRepository.getUserById(id);
    
    if (!user) {
      throw new Error("User not found.");
    }

    return user;
  }
}

export default new UserService();