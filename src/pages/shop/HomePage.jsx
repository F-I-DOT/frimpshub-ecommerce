import MainLayout from "../../layouts/MainLayout";
import { useTheme } from "../../context/ThemeContext";

const HomePage = () => {
  const { theme } = useTheme();

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-r from-black to-gray-900 text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Discover Modern Shopping
        </h1>

        <p className="text-lg text-gray-300 max-w-2xl leading-8">
          Explore premium products with a fast, responsive, and beautiful
          shopping experience.
        </p>

        <button className="mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl text-lg font-semibold transition duration-300 shadow-lg">
          Shop Now
        </button>
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-14">
          Featured Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            className={`rounded-2xl shadow-lg p-10 hover:scale-105 transition duration-300 ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2
              className={`text-4xl font-bold text-center mb-14 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              Sneakers
            </h2>

            <p className={theme === "dark" ? "text-gray-300" : "text-gray-600"}>
              Stylish and comfortable footwear for everyday wear.
            </p>
          </div>

          <div
            className={`rounded-2xl shadow-lg p-10 hover:scale-105 transition duration-300 ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2
              className={`text-4xl font-bold text-center mb-14 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              Fashion
            </h2>

            <p className={theme === "dark" ? "text-gray-300" : "text-gray-600"}>
              Trendy outfits with modern premium designs.
            </p>
          </div>

          <div
            className={`rounded-2xl shadow-lg p-10 hover:scale-105 transition duration-300 ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2
              className={`text-4xl font-bold text-center mb-14 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              Accessories
            </h2>

            <p className={theme === "dark" ? "text-gray-300" : "text-gray-600"}>
              Complete your style with premium accessories.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;
