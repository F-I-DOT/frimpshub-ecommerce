import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";
import { products as defaultProducts } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

const ProductDetailsPage = () => {
  // Get Product ID From URL
  const { id } = useParams();
  const { addToCart } = useCart();
  const { theme } = useTheme();

  // Load Products From Local Storage
  const products =
    JSON.parse(localStorage.getItem("products")) || defaultProducts;

  // Find Product
  const product = products.find((item) => item.id.toString() === id);

  const relatedProducts = products
    .filter((item) => item.id !== product?.id)
    .slice(0, 4);

  // If Product Doesn't Exist
  if (!product) {
    return (
      <MainLayout>
        <div
          className={`text-center py-20 text-3xl font-bold ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          {" "}
          Product Not Found
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.title}
              className="w-full rounded-3xl shadow-2xl object-cover"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-orange-500 font-semibold mb-3">
              {product.category}
            </p>

            <h1 className="text-5xl font-bold mb-6">{product.title}</h1>

            <p
              className={`text-lg leading-8 mb-8 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {" "}
              {product.description ||
                "Premium quality modern product designed for comfort, style, and everyday use."}
            </p>

            <div
              className={`text-4xl font-bold mb-8 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              {" "}
              ₵{product.price}
            </div>

            <button
              onClick={() => addToCart(product)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl text-lg font-semibold transition duration-300"
            >
              Add To Cart
            </button>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-bold mb-10">You May Also Like</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <Link
                to={`/products/${item.id}`}
                key={item.id}
                className={`rounded-2xl shadow-lg overflow-hidden block hover:shadow-2xl transition ${
                  theme === "dark"
                    ? "bg-gray-800 text-white"
                    : "bg-white text-black"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <h3
                    className={`font-semibold text-lg mb-2 ${
                      theme === "dark" ? "text-white" : "text-black"
                    }`}
                  >
                    {" "}
                    {item.title}
                  </h3>

                  <p className="text-orange-500 font-bold mb-4">
                    ₵{item.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default ProductDetailsPage;
