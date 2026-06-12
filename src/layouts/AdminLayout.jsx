import { useEffect, useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = ({ children }) => {
  const [theme, setTheme] = useState("light");
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const savedSettings = JSON.parse(
      localStorage.getItem("storeSettings")
    );

    if (savedSettings?.theme) {
      setTheme(savedSettings.theme);
    }
  }, []);

  return (
    <div className="flex relative">

      <button
  onClick={() => setSidebarOpen(true)}
  className="md:hidden fixed top-4 left-4 z-50 bg-orange-500 text-white px-4 py-2 rounded-lg shadow-lg"
>
  ☰
</button>
<AdminSidebar
  sidebarOpen={sidebarOpen}
  setSidebarOpen={setSidebarOpen}
/>
      <main
        className={`flex-1 min-h-screen p-8 pt-20 md:pt-8 ${
          theme === "dark"
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;