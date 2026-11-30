export type Role = "USER" | "ADMIN" | "STORE_OWNER";

export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  role: Role;
}

export interface Store {
  id: number;
  name: string;
  address: string;
  overallRating: number | null;
  myRating: number | null;
}

export interface Rater {
  userId: number;
  name: string;
  email: string;
  rating: number;
  date: string;
}

export interface OwnerDashboard {
  storeName: string;
  averageRating: number | null;
  totalRatings: number;
  raters: Rater[];
}

export interface AdminStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  address: string;
  role: Role;
  createdAt: string;
}

export interface AdminUserDetails {
  id: number;
  name: string;
  email: string;
  address: string;
  role: Role;
  rating?: number | null;
}

export interface AdminStore {
  id: number;
  name: string;
  email: string;
  address: string;
  rating: number | null;
}
