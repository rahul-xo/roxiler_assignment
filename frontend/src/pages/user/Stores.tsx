import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { Store } from "../../types";
import { getStores, rateStore } from "../../api/stores";
import SortableTable, { type Column } from "../../components/SortableTable";
import StarRating from "../../components/StarRating";

function Stores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [reload, setReload] = useState(0);

  const [modalStore, setModalStore] = useState<Store | null>(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getStores({ search, sortBy, order });
        setStores(data);
      } catch (err: any) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [search, sortBy, order, reload]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearch(searchInput);
  }

  function handleSort(key: string) {
    if (key === sortBy) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setOrder("asc");
    }
  }

  function openModal(store: Store) {
    setModalStore(store);
    setSelectedRating(store.myRating ?? 0);
  }

  function closeModal() {
    setModalStore(null);
    setSelectedRating(0);
  }

  async function handleSubmit() {
    if (!modalStore || !selectedRating) return;
    setSubmitting(true);
    try {
      const res = await rateStore(modalStore.id, selectedRating);
      toast.success(res.message);
      closeModal();
      setReload(reload + 1);
    } catch (err: any) {
      const message = err.response?.data?.message || "Something went wrong";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  const columns: Column<Store>[] = [
    { key: "name", label: "Name", sortable: true },
    { key: "address", label: "Address", sortable: true },
    {
      key: "rating",
      label: "Overall Rating",
      sortable: true,
      render: (row) =>
        row.overallRating === null ? "No ratings yet" : row.overallRating,
    },
    {
      key: "myRating",
      label: "My Rating",
      sortable: false,
      render: (row) =>
        row.myRating === null ? "Not rated" : <StarRating value={row.myRating} />,
    },
    {
      key: "action",
      label: "Action",
      sortable: false,
      render: (row) => (
        <button
          onClick={() => openModal(row)}
          className="rounded-md bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
        >
          {row.myRating === null ? "Rate" : "Modify"}
        </button>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Stores</h1>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by name or address"
          className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Search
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

      {modalStore && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-sm rounded-lg bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">
              {modalStore.name}
            </h2>

            <div className="mb-6">
              <StarRating value={selectedRating} onChange={setSelectedRating} />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedRating || submitting}
                className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Stores;
