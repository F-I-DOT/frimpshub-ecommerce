import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

const AdminSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("storeSettings"));

    if (savedSettings?.theme) {
      setTheme(savedSettings.theme);
    }
  }, []);

  return (
    <aside
      className={`fixed md:static top-0 left-0 z-50 w-64 min-h-screen p-6 transform transition-transform duration-300 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      } ${
        theme === "dark"
          ? "bg-black text-white"
          : "bg-white text-black border-r"
      }`}
    >
      <button
        onClick={() => setSidebarOpen(false)}
        className="md:hidden mb-6 text-2xl font-bold"
      >
        ✕
      </button>
      <Link
        to="/admin"
        className="text-3xl font-bold text-orange-500 mb-10 block"
      >
        FrimpsHub
      </Link>

      <nav className="flex flex-col gap-4">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            isActive
              ? "bg-orange-500 text-white block py-2 px-4 rounded"
              : `block py-2 px-4 rounded ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            isActive
              ? "bg-orange-500 text-white block py-2 px-4 rounded"
              : `block py-2 px-4 rounded ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            isActive
              ? "bg-orange-500 text-white block py-2 px-4 rounded"
              : `block py-2 px-4 rounded ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`
          }
        >
          Orders
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            isActive
              ? "bg-orange-500 text-white block py-2 px-4 rounded"
              : `block py-2 px-4 rounded ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`
          }
        >
          Settings
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            isActive
              ? "bg-orange-500 text-white block py-2 px-4 rounded"
              : `block py-2 px-4 rounded ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`
          }
        >
          Users
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
