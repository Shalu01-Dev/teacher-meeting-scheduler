import User from "../models/user.model";
import { IUser } from "../interfaces/user.interface";

class AuthRepository {
  async findByEmail(email: string) {
    return await User.findOne({ email });
  }

  async createUser(data: Partial<IUser>) {
    return await User.create(data);
  }

  async findById(id: string) {
    return await User.findById(id);
  }

  async updateLastLogin(id: string) {
    return await User.findByIdAndUpdate(
      id,
      {
        lastLogin: new Date(),
      },
      {
        new: true,
      }
    );
  }
}

export default new AuthRepository();