import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { AdminStore } from "../../types";
import { getStores } from "../../api/admin";
import SortableTable, { type Column } from "../../components/SortableTable";

const emptyFilters = { name: "", email: "", address: "" };

function Stores() {
  const [filters, setFilters] = useState(emptyFilters);
  const [applied, setApplied] = useState(emptyFilters);
  const [stores, setStores] = useState<AdminStore[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getStores({ ...applied, sortBy, order });
        setStores(data);
      } catch (err: any) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [applied, sortBy, order]);

  function handleApply(e: React.FormEvent) {
    e.preventDefault();
    setApplied({ ...filters });
  }

  function handleReset() {
    setFilters(emptyFilters);
    setApplied(emptyFilters);
  }

  function handleSort(key: string) {
    if (key === sortBy) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setOrder("asc");
    }
  }

  const columns: Column<AdminStore>[] = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "address", label: "Address", sortable: true },
    {
      key: "rating",
      label: "Rating",
      sortable: true,
      render: (row) => (row.rating === null ? "No ratings yet" : row.rating),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Stores</h1>
        <Link
          to="/admin/stores/new"
          className="rounded-md bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600"
        >
          Add Store
        </Link>
      </div>

      <form
        onSubmit={handleApply}
        className="mb-4 flex flex-wrap items-end gap-2 rounded-lg border border-gray-200 bg-white p-4"
      >
        <div>
          <label className="mb-1 block text-xs text-gray-500">Name</label>
          <input
            type="text"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-gray-500">Email</label>
          <input
            type="text"
            value={filters.email}
            onChange={(e) => setFilters({ ...filters, email: e.target.value })}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-gray-500">Address</label>
          <input
            type="text"
            value={filters.address}
            onChange={(e) => setFilters({ ...filters, address: e.target.value })}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-blue-500 px-4 py-1.5 text-sm text-white hover:bg-blue-600"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-md border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          Reset
        </button>
      </form>

      {loading ? (
        <p className="py-8 text-center text-gray-500">Loading...</p>
      ) : (
        <SortableTable
          columns={columns}
          rows={stores}
          sortBy={sortBy}
          order={order}
          onSort={handleSort}
        />
      )}
    </div>
  );
}

export default Stores;
