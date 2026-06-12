import AdminLayout from "../../layouts/AdminLayout";
import { products } from "../../data/products";
import { orders } from "../../data/orders";
import { Link } from "react-router-dom";
import { users } from "../../data/users";
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const DashboardPage = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("storeSettings"));

    if (savedSettings?.theme) {
      setTheme(savedSettings.theme);
    }
  }, []);

  const cardStyle = `rounded-2xl shadow-lg p-6 hover:shadow-xl transition duration-300 cursor-pointer ${
    theme === "dark" ? "bg-gray-800 text-white" : "bg-white"
  }`;

  // Total Products
  const totalProducts = products.length;

  // Total Orders
  const totalOrders = orders.length;

  // Temporary Users Count
  const totalUsers = users.length;
  // Calculate Revenue From Orders
  const totalRevenue = orders.reduce((total, order) => total + order.total, 0);

  // Returns different colors based on order status
  const getStatusColor = (status) => {
    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    if (status === "Shipped") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "Delivered") {
      return "bg-green-100 text-green-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  const chartData = [
    {
      name: "Products",
      value: totalProducts,
    },
    {
      name: "Orders",
      value: totalOrders,
    },
    {
      name: "Users",
      value: totalUsers,
    },
  ];

  return (
    <AdminLayout>
      {/* Dashboard Title */}
      <h1 className="text-4xl font-bold mb-8">Dashboard Overview</h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Products Card */}
        <Link to="/admin/products">
          <div className={cardStyle}>
            <h3
              className={`mb-2 ${
                theme === "dark" ? "text-gray-300" : "text-gray-500"
              }`}
            >
              Total Products
            </h3>

            <p className="text-4xl font-bold text-orange-500">
              {totalProducts}
            </p>
          </div>
        </Link>

        {/* Orders Card */}
        <Link to="/admin/orders">
          <div className={cardStyle}>
            <h3
              className={`mb-2 ${
                theme === "dark" ? "text-gray-300" : "text-gray-500"
              }`}
            >
              {" "}
              Total Orders
            </h3>

            <p className="text-4xl font-bold text-orange-500">{totalOrders}</p>
          </div>
        </Link>

        {/* Users Card */}
        <Link to="/admin/users">
          <div className={cardStyle}>
            <h3
              className={`mb-2 ${
                theme === "dark" ? "text-gray-300" : "text-gray-500"
              }`}
            >
              {" "}
              Total Users
            </h3>

            <p className="text-4xl font-bold text-orange-500">{totalUsers}</p>
          </div>
        </Link>

        {/* Revenue Card */}

        <div className={cardStyle}>
          <h3
            className={`mb-2 ${
              theme === "dark" ? "text-gray-300" : "text-gray-500"
            }`}
          >
            {" "}
            Total Revenue
          </h3>

          <p className="text-4xl font-bold text-orange-500">₵{totalRevenue}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10 mb-10">
        <h2 className="text-2xl font-bold mb-5">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/admin/products"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Add Product
          </Link>

          <Link
            to="/admin/orders"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            View Orders
          </Link>

          <Link
            to="/admin/settings"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Settings
          </Link>
        </div>
      </div>

      <div className={cardStyle + " mt-12"}>
        <h2 className="text-2xl font-bold mb-6">Store Overview</h2>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis
                dataKey="name"
                stroke={theme === "dark" ? "#ffffff" : "#000000"}
              />

              <YAxis stroke={theme === "dark" ? "#ffffff" : "#000000"} />

              <Tooltip />

              <Bar dataKey="value" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>

        <div className={cardStyle}>
          <table className="w-full">
            <thead className="bg-black text-white">
              <tr>
                <th className="p-4 text-left">Order ID</th>

                <th className="p-4 text-left">Customer</th>

                <th className="p-4 text-left">Total</th>

                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="p-4">#{order.id}</td>

                  <td className="p-4">{order.customer}</td>

                  <td className="p-4">₵{order.total}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardPage;
