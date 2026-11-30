import type { Role } from "../types";

export function getHome(role: Role) {
  if (role === "ADMIN") {
    return "/admin/dashboard";
  }
  if (role === "STORE_OWNER") {
    return "/owner/dashboard";
  }
  return "/stores";
}
