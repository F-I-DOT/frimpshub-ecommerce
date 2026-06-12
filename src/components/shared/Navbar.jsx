// React hooks
import { useState } from "react";

//React Router links

import { Link } from "react-router-dom";

//Icons
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  // state for opening and closing mobile menu
  const [menuOpen, SetMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  return (
    <nav
      className={`shadow-lg ${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* Main Container*/}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo*/}
        <Link to="/" className="text-2xl font-bold text-orange-400">
          FrimpsHub
        </Link>

        {/* Desktop Navigation*/}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="hover:text-orange-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="hover:text-orange-400 transition duration-300"
          >
            Products
          </Link>

          <Link
            to="/cart"
            className="relative hover:text-orange-500 transition duration-300 cursor-pointer"
          >
            <FaShoppingCart size={22} />

            {/* Cart Count */}
            {cartItems.length > 0 && (
              <span className="absolute -top-3 -right-3 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          <button
            onClick={toggleTheme}
            className="border px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <Link
            to="/admin"
            className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg transition duration-300"
          >
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => SetMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className={`md:hidden px-6 py-4 flex flex-col gap-4 ${
            theme === "dark"
              ? "bg-gray-900 text-white"
              : "bg-white text-black border-t"
          }`}
        >
          <Link
            to="/"
            className={`hover:text-orange-400 ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
            onClick={() => SetMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/products"
            className={`hover:text-orange-400 ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
            onClick={() => SetMenuOpen(false)}
          >
            Products
          </Link>

          <Link
            to="/cart"
            className={`hover:text-orange-400 ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
            onClick={() => SetMenuOpen(false)}
          >
            Cart
          </Link>

          <button
            onClick={toggleTheme}
            className="text-left hover:text-orange-400"
          >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>

          <Link
            to="/admin"
            className={`hover:text-orange-400 ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
            onClick={() => SetMenuOpen(false)}
          >
            Admin
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
