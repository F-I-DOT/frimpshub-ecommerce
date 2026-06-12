import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

const MainLayout = ({ children }) => {

    const { theme } = useTheme();

    return (
<div
  className={`min-h-screen flex flex-col ${
    theme === "dark"
      ? "bg-gray-900 text-white"
      : "bg-gray-100 text-black"
  }`}
>
            {/* Navbar */}
            <Navbar/>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <Footer/>
        </div>
    );
};

export default MainLayout;