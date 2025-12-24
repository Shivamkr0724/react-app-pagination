import { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCity,
  FaSortUp,
  FaSortDown,
} from "react-icons/fa";

const PAGE_SIZE = 5;

function UsersTable() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [page, sortField, sortOrder]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${PAGE_SIZE}&_sort=${sortField}&_order=${sortOrder}`
      );

      if (!response.ok) throw new Error("Failed to fetch users");

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (field === sortField) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const SortIcon = ({ field }) =>
    sortField === field ? (
      sortOrder === "asc" ? (
        <FaSortUp />
      ) : (
        <FaSortDown />
      )
    ) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-6">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Users Dashboard
        </h1>

        {/* Loading */}
        {loading && (
          <div className="text-center py-10 text-blue-600 font-semibold">
            Loading users...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-4 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="bg-blue-50 text-blue-700">
                  <th
                    className="px-6 py-4 text-left rounded-l-lg cursor-pointer"
                    onClick={() => handleSort("name")}
                  >
                    <div className="flex items-center gap-2">
                      <FaUser /> Name <SortIcon field="name" />
                    </div>
                  </th>

                  <th
                    className="px-6 py-4 text-left cursor-pointer"
                    onClick={() => handleSort("email")}
                  >
                    <div className="flex items-center gap-2">
                      <FaEnvelope /> Email <SortIcon field="email" />
                    </div>
                  </th>

                  <th className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2">
                      <FaPhone /> Phone
                    </div>
                  </th>

                  <th className="px-6 py-4 text-left rounded-r-lg">
                    <div className="flex items-center gap-2">
                      <FaCity /> City
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="bg-white shadow-sm hover:shadow-md transition rounded-lg"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800 rounded-l-lg">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {user.phone}
                    </td>
                    <td className="px-6 py-4 rounded-r-lg">
                      {user.address.city}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            Previous
          </button>

          <span className="font-semibold text-gray-700">
            Page {page}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default UsersTable;
