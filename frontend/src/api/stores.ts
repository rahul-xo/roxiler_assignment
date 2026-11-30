import api from "./axios";
import type { Store } from "../types";

export async function getStores(params: {
  search: string;
  sortBy: string;
  order: string;
}): Promise<Store[]> {
  const res = await api.get("/stores", { params });
  return res.data;
}

export async function rateStore(storeId: number, value: number) {
  const res = await api.put(`/stores/${storeId}/rating`, { value });
  return res.data;
}
