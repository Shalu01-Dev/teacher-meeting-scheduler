import { Request, Response } from "express";
import userService from "../services/user.service";

class UserController {
  async getUsers(req: Request, res: Response) {
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      data: users,
    });
  }
}

export default new UserController();