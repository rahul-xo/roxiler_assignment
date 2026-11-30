import api from "./axios";
import type { AdminStats, AdminUser, AdminUserDetails, AdminStore, Role } from "../types";

export async function getDashboard(): Promise<AdminStats> {
  const res = await api.get("/admin/dashboard");
  return res.data;
}

export async function getUsers(params: {
  name: string;
  email: string;
  address: string;
  role: string;
  sortBy: string;
  order: string;
}): Promise<AdminUser[]> {
  const res = await api.get("/admin/users", { params });
  return res.data;
}

export async function getUserById(id: number): Promise<AdminUserDetails> {
  const res = await api.get(`/admin/users/${id}`);
  return res.data;
}

export async function getStores(params: {
  name: string;
  email: string;
  address: string;
  sortBy: string;
  order: string;
}): Promise<AdminStore[]> {
  const res = await api.get("/admin/stores", { params });
  return res.data;
}

export async function createUser(data: {
  name: string;
  email: string;
  address: string;
  password: string;
  role: Role;
}) {
  const res = await api.post("/admin/users", data);
  return res.data;
}

export async function createStore(data: {
  name: string;
  email: string;
  address: string;
  ownerId: number;
}) {
  const res = await api.post("/admin/stores", data);
  return res.data;
}
