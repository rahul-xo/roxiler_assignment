import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { AdminStats } from "../../types";
import { getDashboard } from "../../api/admin";

function Dashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getDashboard();
        setStats(data);
      } catch (err: any) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading...</p>;
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Admin Dashboard</h1>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/admin/users"
          className="rounded-lg border border-gray-200 bg-white p-6 hover:shadow-sm"
        >
          <p className="text-sm text-gray-500">Total Users</p>
          <p className="text-2xl font-semibold text-gray-800">{stats.totalUsers}</p>
        </Link>

        <Link
          to="/admin/stores"
          className="rounded-lg border border-gray-200 bg-white p-6 hover:shadow-sm"
        >
          <p className="text-sm text-gray-500">Total Stores</p>
          <p className="text-2xl font-semibold text-gray-800">{stats.totalStores}</p>
        </Link>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <p className="text-sm text-gray-500">Total Ratings</p>
          <p className="text-2xl font-semibold text-gray-800">{stats.totalRatings}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
