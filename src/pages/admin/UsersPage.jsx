import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import AdminLayout from "../../layouts/AdminLayout";
import { users } from "../../data/users";
import { toast } from "react-toastify";

const UsersPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("storeSettings"));

    if (savedSettings?.theme) {
      setTheme(savedSettings.theme);
    }
  }, []);

  // Store users in state
  const [usersList, setUsersList] = useState(users);

  // Suspend User
  const handleSuspend = async (id) => {
    const result = await Swal.fire({
      title: "Suspend User?",
      text: "The user will lose access to the store.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Suspend",
    });

    if (!result.isConfirmed) {
      return;
    }

    const updatedUsers = usersList.filter((user) => user.id !== id);

    setUsersList(updatedUsers);

    toast.success("User suspended successfully");
  };

  // Status Badge Colors
  const getStatusColor = (status) => {
    if (status === "Active") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Suspended") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  if (loading) {
    return (
      <AdminLayout>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* Page Title */}
      <h1
        className={`text-4xl font-bold mb-8 ${
          theme === "dark" ? "text-white" : "text-black"
        }`}
      >
        {" "}
        Users Management
      </h1>

      {/* Users Table */}
      <div
        className={`rounded-2xl shadow-lg overflow-x-auto ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <table className="w-full min-w-[600px]">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-2 md:p-4 text-left">Name</th>

              <th className="p-2 md:p-4 text-left">Email</th>

              <th className="p-2 md:p-4 text-left">Role</th>

              <th className="p-2 md:p-4 text-left">Status</th>

              <th className="p-2 md:p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {usersList.map((user) => (
              <tr
                key={user.id}
                className={`border-b ${
                  theme === "dark" ? "border-gray-700" : ""
                }`}
              >
                <td className="p-2 md:p-4">{user.name}</td>

                <td className="p-4 break-all">{user.email}</td>
                <td className="p-2 md:p-4">{user.role}</td>

                <td className="p-2 md:p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      user.status,
                    )}`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-4">
                  <button
                    onClick={() => handleSuspend(user.id)}
                    disabled={user.status === "Suspended"}
                    className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-3 py-2 text-sm rounded-lg"
                  >
                    {user.status === "Suspended" ? "Suspended" : "Suspend"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default UsersPage;
