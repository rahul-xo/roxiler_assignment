import { Response } from "express";
import * as adminService from "../services/admin.service";
import * as userService from "../services/user.service";
import * as storeService from "../services/store.service";
import { AuthRequest } from "../middlewares/verifyToken";

export const getDashboard = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const stats = await adminService.getDashboardStats();
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const addUser = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { name, email, address, password, role } = req.body;
    const user = await userService.createUser(name, email, address, password, role);
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") {
      res.status(409).json({ message: "Email already registered" });
      return;
    }
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const listUsers = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const users = await adminService.listUsers(req.query);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const listStores = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const stores = await adminService.listStores(req.query);
    res.status(200).json(stores);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const getUserDetails = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: "Id must be a number" });
      return;
    }
    const user = await adminService.getUserDetails(id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const addStore = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await storeService.createStore(name, email, address, ownerId);
    res.status(201).json({ message: "Store created successfully", store });
  } catch (error) {
    if ((error as Error).message === "OWNER_NOT_STORE_OWNER") {
      res.status(400).json({ message: "Owner not found or is not a STORE_OWNER" });
      return;
    }
    if ((error as Error).message === "OWNER_ALREADY_HAS_STORE") {
      res.status(400).json({ message: "This owner already has a store" });
      return;
    }
    if ((error as { code?: string }).code === "P2002") {
      res.status(409).json({ message: "Store email already registered" });
      return;
    }
    res.status(500).json({ message: "Something went wrong" });
  }
};
