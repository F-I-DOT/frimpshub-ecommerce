import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import AdminLayout from "../../layouts/AdminLayout";
import { orders } from "../../data/orders";

const OrdersPage = () => {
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

  if (loading) {
    return (
      <AdminLayout>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <h1
        className={`text-4xl font-bold mb-8 ${
          theme === "dark" ? "text-white" : "text-black"
        }`}
      >
        Orders Management
      </h1>

      <div
        className={`rounded-2xl shadow-lg overflow-hidden ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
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
              <tr
                key={order.id}
                className={`border-b ${
                  theme === "dark" ? "border-gray-700" : ""
                }`}
              >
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
    </AdminLayout>
  );
};

export default OrdersPage;
