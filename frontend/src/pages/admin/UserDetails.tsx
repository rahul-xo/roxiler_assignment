import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { AdminUserDetails } from "../../types";
import { getUserById } from "../../api/admin";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState<AdminUserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getUserById(Number(id));
        setUser(data);
      } catch (err: any) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          const message = err.response?.data?.message || "Something went wrong";
          toast.error(message);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading...</p>;
  }

  if (notFound) {
    return <p className="py-8 text-center text-gray-500">User not found</p>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <Link to="/admin/users" className="text-sm text-blue-500 hover:underline">
        Back to users
      </Link>

      <div className="mt-4 max-w-md rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="mb-4 text-xl font-bold text-gray-800">{user.name}</h1>

        <div className="space-y-3 text-sm">
          <div>
            <p className="text-gray-500">Email</p>
            <p className="text-gray-800">{user.email}</p>
          </div>
          <div>
            <p className="text-gray-500">Address</p>
            <p className="text-gray-800">{user.address}</p>
          </div>
          <div>
            <p className="text-gray-500">Role</p>
            <p className="text-gray-800">{user.role}</p>
          </div>
          {user.role === "STORE_OWNER" && (
            <div>
              <p className="text-gray-500">Store Rating</p>
              <p className="text-gray-800">
                {user.rating === null || user.rating === undefined
                  ? "No ratings yet"
                  : user.rating}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
