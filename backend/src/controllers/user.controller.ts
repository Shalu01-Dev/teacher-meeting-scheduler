import { Request, Response } from "express";
import userService from "../services/user.service";

class UserController {
  async getUsers(req: Request, res: Response) {
    const { role } = req.query;
    const users = await userService.getAllUsers(role as "teacher" | "candidate");

    res.status(200).json({
      success: true,
      data: users,
    });
  }

  async getProfile(req: Request, res: Response) {
    const userId = (req as any).user?.id;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await userService.getUserById(userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  }
}

export default new UserController();