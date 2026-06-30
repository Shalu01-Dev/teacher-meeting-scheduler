import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_CONFIG } from "../config/jwt";
import authRepository from "../repositories/auth.repository";
import { IUser } from "../interfaces/user.interface";

class AuthService {
  async register(data: IUser) {
    const existingUser =
      await authRepository.findByEmail(data.email);

    if (existingUser) {
      throw new Error("Email already exists");
    }

    const hashedPassword =
      await bcrypt.hash(data.password, 10);

    const user =
      await authRepository.createUser({
        ...data,
        password: hashedPassword,
      });

    const { password, ...userWithoutPassword } =
      user.toObject();

    return userWithoutPassword;
  }

  async login(email: string, password: string) {

    const user =
        await authRepository.findByEmail(email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch =
        await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    user.lastLogin = new Date();

    await user.save();

    const token = jwt.sign(
    {
        id: user._id,
        role: user.role,
    },
    JWT_CONFIG.secret,
    {
        expiresIn: JWT_CONFIG.expiresIn,
    }
    );

    const { password: _, ...userWithoutPassword } =
        user.toObject();

    return {
        token,
        user: userWithoutPassword,
    };
}
}

export default new AuthService();