import { useState } from "react";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { changePassword } from "../../api/auth";
import { validatePassword } from "../../utils/validation";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    let newPasswordError = validatePassword(newPassword);
    if (!newPasswordError && newPassword === oldPassword) {
      newPasswordError = "New password must be different from the old password";
    }

    const newErrors = {
      oldPassword: oldPassword ? "" : "Old password is required",
      newPassword: newPasswordError,
      confirmPassword:
        confirmPassword === newPassword ? "" : "Passwords do not match",
    };
    setErrors(newErrors);

    if (
      newErrors.oldPassword ||
      newErrors.newPassword ||
      newErrors.confirmPassword
    ) {
      return;
    }

    try {
      await changePassword(oldPassword, newPassword);
      toast.success("Password changed successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setErrors({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err: unknown) {
      let message = "Something went wrong";
      if (
        isAxiosError<{
          errors?: { msg: string }[];
          message?: string;
        }>(err)
      ) {
        const data = err.response?.data;
        message = data?.errors?.[0]?.msg || data?.message || message;
      }
      toast.error(message);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Change Password
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Old Password
            </label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.oldPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.oldPassword}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-600">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.newPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.newPassword}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;
