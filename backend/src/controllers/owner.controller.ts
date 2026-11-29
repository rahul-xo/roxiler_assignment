import { Response } from "express";
import * as ownerService from "../services/owner.service";
import { AuthRequest } from "../middlewares/verifyToken";

export const getDashboard = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Not logged in" });
      return;
    }
    const dashboard = await ownerService.getDashboard(req.user.userId, req.query);
    res.status(200).json(dashboard);
  } catch (error) {
    if ((error as Error).message === "OWNER_NO_STORE") {
      res.status(404).json({ message: "You do not have a store yet" });
      return;
    }
    res.status(500).json({ message: "Something went wrong" });
  }
};
