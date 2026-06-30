import bcrypt from "bcrypt";
import User from "../models/user.model";
import { IUser } from "../interfaces/user.interface";

class AuthService {
  async register(data: IUser) {
    const existingUser = await User.findOne({
      email: data.email,
    });

    if (existingUser) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(
      data.password,
      10
    );

    const user = await User.create({
      ...data,
      password: hashedPassword,
    });

    return user;
  }
}

export default new AuthService();