import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import AdminLayout from "../../layouts/AdminLayout";
import { toast } from "react-toastify";

const SettingsPage = () => {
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

  // Store Settings State
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("storeSettings");

    return savedSettings
      ? JSON.parse(savedSettings)
      : {
          storeName: "FrimpsHub",
          email: "support@frimpshub.com",
          phone: "+233 24 529 9733",
          address: "Kumasi, Ghana",
          logo: "",
          theme: "light",
        };
  });

  useEffect(() => {
    localStorage.setItem("storeSettings", JSON.stringify(settings));
  }, [settings]);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings({
      ...settings,
      [name]: value,
    });
  };

  // Save Settings
  const handleSave = () => {
    toast.success("Settings saved successfully!");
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
      {/* Page Heading */}
      <h1
        className={`text-4xl font-bold mb-8 ${
          theme === "dark" ? "text-white" : "text-black"
        }`}
      >
        {" "}
        Store Settings
      </h1>

      {/* Settings Form */}
      <div
        className={`p-8 rounded-2xl shadow-lg max-w-3xl ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        {/* Store Name */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Store Name</label>

          <input
            type="text"
            name="storeName"
            value={settings.storeName}
            onChange={handleChange}
            className={`w-full border rounded-lg p-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />
        </div>

        {/* Store Email */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Store Email</label>

          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            className={`w-full border rounded-lg p-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />
        </div>

        {/* Store Phone */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Store Phone</label>

          <input
            type="text"
            name="phone"
            value={settings.phone}
            onChange={handleChange}
            className={`w-full border rounded-lg p-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />
        </div>

        {/* Store Address */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Store Address</label>

          <input
            type="text"
            name="address"
            value={settings.address}
            onChange={handleChange}
            className={`w-full border rounded-lg p-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />
        </div>

        {/* Logo URL */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Store Logo URL</label>

          <input
            type="text"
            name="logo"
            value={settings.logo}
            onChange={handleChange}
            className={`w-full border rounded-lg p-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
            placeholder="https://example.com/logo.png"
          />
        </div>

        {/* Theme Setting */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Admin Theme</label>

          <select
            name="theme"
            value={settings.theme}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="light">Light Mode</option>

            <option value="dark">Dark Mode</option>
          </select>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Save Changes
        </button>
      </div>
    </AdminLayout>
  );
};

export default SettingsPage;
