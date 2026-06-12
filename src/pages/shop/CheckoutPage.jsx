import MainLayout from "../../layouts/MainLayout";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

const CheckoutPage = () => {
  // Get Cart Data
  const { cartItems } = useCart();
  const { theme } = useTheme();

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Layout
  return (
    <MainLayout>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1
          className={`text-5xl font-bold mb-12 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          Checkout
        </h1>

        {/*Grid Layout*/}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Shipping Form */}
          <div
            className={`lg:col-span-2 rounded-2xl shadow-lg p-8 ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl">
              <input
                type="text"
                placeholder="First Name"
                className={`border rounded-xl px-4 py-3 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />

              <input
                type="text"
                placeholder="Last Name"
                className={`border rounded-xl px-4 py-3 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />

              <input
                type="email"
                placeholder="Email Address"
                className={`border rounded-xl px-4 py-3 md:col-span-2 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />

              <input
                type="text"
                placeholder="Phone Number"
                className={`border rounded-xl px-4 py-3 md:col-span-2 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />

              <input
                type="text"
                placeholder="City"
                className={`border rounded-xl px-4 py-3 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />

              <input
                type="text"
                placeholder="Country"
                className={`border rounded-xl px-4 py-3 ${
                  theme === "dark"
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-black"
                }`}
              />
            </div>
          </div>

          {/* Order Summary*/}
          <div
            className={`rounded-2xl shadow-lg p-8 h-fit ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4">
              {/*Cart Items Loop*/}
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.title} × {item.quantity}
                  </span>

                  <span>${item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <hr
              className={`my-6 ${
                theme === "dark" ? "border-gray-700" : "border-gray-300"
              }`}
            />
            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>

              <span>${totalPrice}</span>
            </div>

            <button className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold transition duration-300">
              Place Order
            </button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default CheckoutPage;
