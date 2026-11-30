import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { getHome } from "./routes/roleHome";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminUserDetails from "./pages/admin/UserDetails";
import AdminAddUser from "./pages/admin/AddUser";
import AdminAddStore from "./pages/admin/AddStore";
import AdminStores from "./pages/admin/Stores";
import Stores from "./pages/user/Stores";
import OwnerDashboard from "./pages/owner/Dashboard";
import ChangePassword from "./pages/shared/ChangePassword";

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to={getHome(user.role)} /> : <Login />}
      />
      <Route
        path="/signup"
        element={user ? <Navigate to={getHome(user.role)} /> : <Signup />}
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users/new"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminAddUser />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users/:id"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminUserDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/stores/new"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminAddStore />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/stores"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminStores />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stores"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <Stores />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute allowedRoles={["STORE_OWNER"]}>
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/change-password"
        element={
          <ProtectedRoute allowedRoles={["USER", "ADMIN", "STORE_OWNER"]}>
            <ChangePassword />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to={user ? getHome(user.role) : "/login"} />} />
      <Route path="*" element={<Navigate to={user ? getHome(user.role) : "/login"} />} />
    </Routes>
  );
};

export default App;
