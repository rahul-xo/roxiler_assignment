import api from "./axios";

export async function changePassword(oldPassword: string, newPassword: string) {
  const res = await api.put("/users/change-password", {
    oldPassword,
    newPassword,
  });
  return res.data;
}
