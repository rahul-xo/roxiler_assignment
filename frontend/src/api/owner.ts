import api from "./axios";
import type { OwnerDashboard } from "../types";

export async function getOwnerDashboard(params: {
  sortBy: string;
  order: string;
}): Promise<OwnerDashboard> {
  const res = await api.get("/owner/dashboard", { params });
  return res.data;
}
