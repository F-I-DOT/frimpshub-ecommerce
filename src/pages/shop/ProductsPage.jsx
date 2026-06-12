import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

import MainLayout from "../../layouts/MainLayout";
import ProductCard from "../../components/shared/ProductCard";

import { products as defaultProducts } from "../../data/products";
const ProductsPage = () => {
  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Category State
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Load Products From Local Storage
  const products =
    JSON.parse(localStorage.getItem("products")) || defaultProducts;

  // Product Categories
  const Categories = [
    "All",
    "Shoes",
    "Fashion",
    "Accessories",
    "Electronics",
    "Bags",
  ];

  // Filter Products
  const filteredProducts = products.filter((product) => {
    //Match Search
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    // Match Category
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const { theme } = useTheme();
  return (
    <MainLayout>
      <section className="max-w-7xl mx-auto px-6 py-20">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold mb-4">Our Products</h1>

          <p
            className={`text-lg ${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {" "}
            Discover premium modern products.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-14">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full lg:w-96 px-5 py-3 rounded-xl border focus:outline-none focus:ring-orange-500 ${
              theme === "dark"
                ? "bg-gray-800 text-white border-gray-700"
                : "bg-white text-black border-gray-300"
            }`}
          />
          {/* Categories */}
          <div className="flex flex-wrap gap-4">
            {Categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-xl transition duration-300 font-medium
                
              ${
                selectedCategory === category
                  ? "bg-orange-500 text-white"
                  : theme === "dark"
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-white text-black hover:bg-orange-100"
              }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div
              className={`col-span-full text-center text-xl ${
                theme === "dark" ? "text-gray-300" : "text-gray-500"
              }`}
            >
              {" "}
              No products found.
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default ProductsPage;
