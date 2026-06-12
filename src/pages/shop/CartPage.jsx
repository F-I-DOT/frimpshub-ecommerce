import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

const CartPage = () => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();
  const { theme } = useTheme();
  // Calculate Total Price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <MainLayout>
      <section className="max-w-7xl mx-auto px-6 py-20">
        {/* Heading */}
        <div className="mb-14">
          <h1 className="text-5xl font-bold mb-4">Shopping Cart</h1>

          <p
            className={`text-lg ${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Review your selected products.
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div
            className={`rounded-2xl shadow-lg p-10 text-center ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>

            <p className={theme === "dark" ? "text-gray-300" : "text-gray-500"}>
              Add some products to continue shopping.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl shadow-lg p-5 flex flex-col sm:flex-row gap-6 items-center ${
                    theme === "dark"
                      ? "bg-gray-800 text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-40 h-40 object-cover rounded-xl"
                  />

                  {/* Product Info */}
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{item.title}</h2>

                    <p
                      className={`mb-3 ${
                        theme === "dark" ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {item.category}
                    </p>

                    <p className="text-orange-500 text-xl font-bold">
                      ${item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className={`w-8 h-8 rounded-lg ${
                          theme === "dark"
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-gray-200 hover:bg-gray-300"
                        }`}
                      >
                        -
                      </button>

                      <span className="font-semibold">{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className={`w-8 h-8 rounded-lg ${
                          theme === "dark"
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-gray-200 hover:bg-gray-300"
                        }`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl transition duration-300"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div
              className={`rounded-2xl shadow-lg p-8 h-fit ${
                theme === "dark"
                  ? "bg-gray-800 text-white"
                  : "bg-white text-black"
              }`}
            >
              <h2 className="text-3xl font-bold mb-8">Order Summary</h2>

              <div className="flex justify-between mb-5 text-lg">
                <span>Total Items</span>

                <span>{cartItems.length}</span>
              </div>

              <div className="flex justify-between mb-8 text-2xl font-bold">
                <span>Total</span>

                <span>${totalPrice}</span>
              </div>

              <Link
                to="/checkout"
                className="block text-center w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-lg font-semibold transition duration-300"
              >
                Proceed To Checkout
              </Link>
            </div>
          </div>
        )}
      </section>
    </MainLayout>
  );
};

export default CartPage;
