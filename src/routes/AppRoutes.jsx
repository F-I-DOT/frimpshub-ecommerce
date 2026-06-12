import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFoundPage from "../pages/NotFoundPage";

// Shop Pages
import HomePage from "../pages/shop/HomePage";
import ProductsPage from "../pages/shop/ProductsPage";
import CartPage from "../pages/shop/CartPage";
import ProductDetailsPage from "../pages/shop/ProductDetailsPage";
import CheckoutPage from "../pages/shop/CheckoutPage";
import TermsPage from "../pages/shop/TermsPage";

//Admin pages
import DashboardPage from "../pages/admin/DashboardPage";
import ProductsAdminPage from "../pages/admin/ProductsAdminPage";
import OrdersPage from "../pages/admin/OrdersPage";
import UsersPage from "../pages/admin/UsersPage";
import SettingsPage from "../pages/admin/SettingsPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Shop Routes*/}
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/terms" element={<TermsPage />} />
        {/* Admin Routes */} <Route path="/admin" element={<DashboardPage />} />
        <Route path="/admin/products" element={<ProductsAdminPage />} />
        <Route path="/admin/orders" element={<OrdersPage />} />
        <Route path="/admin/users" element={<UsersPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
        {/* Not Found Page Routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
