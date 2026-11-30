import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { OwnerDashboard, Rater } from "../../types";
import { getOwnerDashboard } from "../../api/owner";
import SortableTable, { type Column } from "../../components/SortableTable";
import StarRating from "../../components/StarRating";

function Dashboard() {
  const [data, setData] = useState<OwnerDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [noStore, setNoStore] = useState(false);
  const [sortBy, setSortBy] = useState("date");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const result = await getOwnerDashboard({ sortBy, order });
        setData(result);
        setNoStore(false);
      } catch (err: any) {
        if (err.response?.status === 404) {
          setNoStore(true);
        } else {
          const message = err.response?.data?.message || "Something went wrong";
          toast.error(message);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [sortBy, order]);

  function handleSort(key: string) {
    if (key === sortBy) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setOrder("asc");
    }
  }

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading...</p>;
  }

  if (noStore) {
    return (
      <p className="py-8 text-center text-gray-500">
        No store is assigned to your account yet.
      </p>
    );
  }

  if (!data) {
    return null;
  }

  const columns: Column<Rater>[] = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "rating",
      label: "Rating",
      sortable: true,
      render: (row) => (
        <span className="flex items-center gap-2">
          <StarRating value={row.rating} />
          {row.rating}
        </span>
      ),
    },
    {
      key: "date",
      label: "Date",
      sortable: true,
      render: (row) =>
        new Date(row.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">{data.storeName}</h1>

      <div className="mb-6 flex gap-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">Average Rating</p>
          <p className="text-xl font-semibold text-gray-800">
            {data.averageRating === null
              ? "No ratings yet"
              : data.averageRating.toFixed(1)}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">Total Ratings</p>
          <p className="text-xl font-semibold text-gray-800">{data.totalRatings}</p>
        </div>
      </div>

      <SortableTable
        columns={columns}
        rows={data.raters}
        sortBy={sortBy}
        order={order}
        onSort={handleSort}
      />
    </div>
  );
}

export default Dashboard;
