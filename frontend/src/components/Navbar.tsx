import { useAuth } from "../context/AuthContext";
import { useNavigate, NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function linkClass(isActive: boolean) {
    return isActive ? "text-blue-600 font-medium" : "text-gray-600 hover:text-gray-900";
  }

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-gray-800">{user.name}</span>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
          {user.role}
        </span>
      </div>

      {user.role === "ADMIN" && (
        <div className="flex items-center gap-4 text-sm">
          <NavLink to="/admin/dashboard" className={({ isActive }) => linkClass(isActive)}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => linkClass(isActive)}>
            Users
          </NavLink>
          <NavLink to="/admin/stores" className={({ isActive }) => linkClass(isActive)}>
            Stores
          </NavLink>
        </div>
      )}

      <NavLink
        to="/change-password"
        className={({ isActive }) => linkClass(isActive)}
      >
        Change Password
      </NavLink>

      <button
        onClick={handleLogout}
        className="flex items-center gap-1 rounded-md bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
      >
        <LogOut size={16} />
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
