import MainLayout from "../../layouts/MainLayout";
import { useTheme } from "../../context/ThemeContext";

const TermsPage = () => {
  const { theme } = useTheme();

  return (
    <MainLayout>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1
          className={`text-4xl font-bold mb-8 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          Terms & Conditions
        </h1>

        <div
          className={`space-y-8 leading-8 ${
            theme === "dark" ? "text-gray-300" : "text-gray-700"
          }`}
        >
          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              1. Introduction
            </h2>

            <p>
              Welcome to FrimpsHub. By using our website, you agree to comply
              with these Terms and Conditions.
            </p>
          </div>

          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              2. Products
            </h2>

            <p>
              We strive to provide accurate product information. However,
              prices, descriptions, and availability may change without notice.
            </p>
          </div>

          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              3. Orders
            </h2>

            <p>
              Orders placed through the website are subject to acceptance and
              availability.
            </p>
          </div>

          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              4. Payments
            </h2>

            <p>
              Payment details are processed securely through approved payment
              providers.
            </p>
          </div>

          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              5. Returns & Refunds
            </h2>

            <p>
              Customers may request returns and refunds according to our return
              policy.
            </p>
          </div>

          <div>
            <h2
              className={`text-2xl font-semibold mb-3 ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              6. Contact Us
            </h2>

            <p>
              For questions regarding these Terms, please contact our support
              team.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default TermsPage;
