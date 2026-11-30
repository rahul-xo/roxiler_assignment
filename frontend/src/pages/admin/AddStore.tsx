import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createStore, getUsers } from "../../api/admin";
import {
  validateName,
  validateEmail,
  validateAddress,
} from "../../utils/validation";
import type { AdminUser } from "../../types";

function AddStore() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const [owners, setOwners] = useState<AdminUser[]>([]);
  const [ownersLoading, setOwnersLoading] = useState(true);
  const [ownersLoadFailed, setOwnersLoadFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    address: "",
    owner: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    async function loadOwners() {
      setOwnersLoading(true);
      setOwnersLoadFailed(false);
      try {
        const data = await getUsers({
          name: "",
          email: "",
          address: "",
          role: "STORE_OWNER",
          sortBy: "name",
          order: "asc",
        });
        setOwners(data);
      } catch (err: any) {
        setOwnersLoadFailed(true);
        const data = err.response?.data;
        const message =
          data?.errors?.[0]?.msg || data?.message || "Something went wrong";
        toast.error(message);
      } finally {
        setOwnersLoading(false);
      }
    }
    loadOwners();
  }, [retryCount]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = {
      name: validateName(name),
      email: validateEmail(email),
      address: validateAddress(address),
      owner: ownerId ? "" : "Please select an owner",
    };
    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.address || newErrors.owner) {
      return;
    }

    try {
      await createStore({ name, email, address, ownerId: Number(ownerId) });
      toast.success("Store created successfully");
      navigate("/admin/stores");
    } catch (err: any) {
      const data = err.response?.data;
      const message = data?.errors?.[0]?.msg || data?.message || "Something went wrong";
      toast.error(message);
    }
  }

  if (ownersLoading) {
    return <p className="py-8 text-center text-gray-500">Loading...</p>;
  }

  if (ownersLoadFailed) {
    return (
      <div className="mx-auto max-w-5xl p-6 text-center">
        <p className="py-8 text-gray-500">
          Could not load store owners. Please try again.
        </p>
        <button
          type="button"
          onClick={() => setRetryCount(retryCount + 1)}
          className="rounded-md bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  if (owners.length === 0) {
    return (
      <div className="mx-auto max-w-5xl p-6 text-center">
        <p className="py-8 text-center text-gray-500">
          No store owners found. Add a user with the Store Owner role first.
        </p>
        <button
          type="button"
          onClick={() => navigate("/admin/stores")}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">Add Store</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-gray-600">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-600">Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-500">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-600">Owner</label>
            <select
              value={ownerId}
              onChange={(e) => setOwnerId(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">Select an owner</option>
              {owners.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name} ({owner.email})
                </option>
              ))}
            </select>
            {errors.owner && <p className="mt-1 text-sm text-red-500">{errors.owner}</p>}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate("/admin/stores")}
              className="flex-1 rounded-md border border-gray-300 py-2 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStore;
