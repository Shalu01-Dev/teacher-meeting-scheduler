import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { StatusCodes } from "http-status-codes";

import authService from "../services/auth.service";

class AuthController {
  async register(req: Request, res: Response) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        errors: errors.array(),
      });
    }

    const user = await authService.register(req.body);

    return res.status(StatusCodes.CREATED).json({
      success: true,
      message: "User registered successfully.",
      data: user,
    });
  }

   async login(req: Request, res: Response) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        errors: errors.array(),
      });
    }

    const result = await authService.login(
      req.body.email,
      req.body.password
    );

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Login successful.",
      data: result,
    });
  }
}

export default new AuthController();