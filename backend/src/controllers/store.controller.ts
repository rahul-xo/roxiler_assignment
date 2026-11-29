import { Response } from "express";
import * as storeService from "../services/store.service";
import { AuthRequest } from "../middlewares/verifyToken";

export const listStores = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Not logged in" });
      return;
    }
    const stores = await storeService.listStores(req.user.userId, req.query);
    res.status(200).json(stores);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const rateStore = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Not logged in" });
      return;
    }
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: "Id must be a number" });
      return;
    }
    const { value } = req.body;
    const rating = await storeService.submitRating(req.user.userId, id, value);
    res.status(200).json({ message: "Rating saved successfully", value: rating.value });
  } catch (error) {
    if ((error as Error).message === "STORE_NOT_FOUND") {
      res.status(404).json({ message: "Store not found" });
      return;
    }
    res.status(500).json({ message: "Something went wrong" });
  }
};
