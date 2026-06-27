import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const healthCheck = (
  req: Request,
  res: Response
): void => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: "Server is running",
    timestamp: new Date(),
  });
};