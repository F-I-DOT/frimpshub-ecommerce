import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer
      className={`mt-20 ${
        theme === "dark"
          ? "bg-black text-white"
          : "bg-white text-black border-t"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-bold text-orange-400 mb-4">
            FrimpsHub
          </Link>
          <p
            className={`leading-7 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Bringing you stylish products, smooth shopping, and a modern digital
            experience all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

          <ul
            className={`space-y-3 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            <li>
              <Link to="/" className="hover:text-orange-400">
                Home
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-orange-400">
                Products
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-orange-400">
                Cart
              </Link>
            </li>

            <li>
              <Link to="/terms" className="hover:text-orange-400">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>

          <p className={theme === "dark" ? "text-gray-400" : "text-gray-600"}>
            support@frimpshub.com
          </p>

          <p
            className={`mt-2 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            +233 24 529 9733
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className={`py-5 text-center ${
          theme === "dark"
            ? "border-t border-gray-800 text-gray-500"
            : "border-t border-gray-200 text-gray-600"
        }`}
      >
        © 2026 FrimpsHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
