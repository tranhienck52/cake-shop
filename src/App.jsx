import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Users from "./pages/Users.jsx";
import Categories from "./pages/Categories.jsx";
import Products from "./pages/Products.jsx";
import Orders from "./pages/Orders.jsx";
import Discounts from "./pages/Discounts.jsx";
import AdminSupportChatPage from "./pages/AdminSupportChatPage.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import ProductSizePage from "./pages/ProductSizePage.jsx";

import LayoutRoot from "./components/LayoutRoot.jsx";

import LoginForm from "./components/LoginForm/LoginForm.jsx";
import RegisterForm from "./components/LoginForm/RegisterForm.jsx";
import ResetPassword from "./components/LoginForm/ResetPassword.jsx";
import RsPassByEmail from "./components/LoginForm/RsPassByEmail.jsx";
import UserInfo from "./components/UserForm/UserInfo.jsx";
import AddressList from "./components/UserForm/AddressList.jsx";
import UserPage from "./components/UserForm/UserPage.jsx";
import UserPassChange from "./components/UserForm/UserPassChange.jsx";
import UserSupport from "./components/UserForm/UserSupport.jsx";
import CollectionsPage from "./components/Pages/CollectionsPage.jsx";
import CollectionDetail from "./components/Pages/CollectionDetail.jsx";
import ProductDetail from "./components/Pages/ProductDetail.jsx";
import CartPage from "./components/Pages/CartPage.jsx";
import Checkout from "./components/Pages/Checkout.jsx";
import SearchPage from "./components/Pages/SearchPage.jsx";
import ThankYou from "./components/Pages/ThankYou.jsx";
import AboutPage from "./components/Pages/AboutPage/AboutPage.jsx";
import ContactPage from "./components/Pages/ContactPage/ContactPage.jsx";
import { ToastContainer } from "react-toastify";
import Index from "./components/Pages/Homepage/Index";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import VNPayReturn from "./components/Pages/VNPayReturn.jsx";
import PaymentFailed from "./components/PaymentFailed.jsx";
import OrderHistory from "./components/UserForm/OrderHistory.jsx";

import "react-toastify/dist/ReactToastify.css";

function App() {
  const location = useLocation();

  // Kiểm tra admin route
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <CartProvider>
        {/* Sidebar chỉ hiện trên admin */}
        {isAdminRoute && <Sidebar />}

        <div className={` ${isAdminRoute ? "ml-64" : ""} w-full`}>
          {/* Navbar + Footer chỉ hiện trên user/public */}
          {!isAdminRoute && <Navbar />}

          <Routes>
            {/* Public + User Routes */}
            <Route element={<LayoutRoot />}>
              <Route index element={<Index />} />

              {/* Auth */}
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/resetpass" element={<ResetPassword />} />
              <Route path="/rspassbyemail" element={<RsPassByEmail />} />

              {/* User Pages */}
              <Route path="/userPage" element={<UserPage />}>
                <Route index element={<UserInfo />} />
                <Route path="userInfo" element={<UserInfo />} />
                <Route path="address" element={<AddressList />} />
                <Route path="passChange" element={<UserPassChange />} />
                <Route path="userSupport" element={<UserSupport />} />
                <Route path="orderHistory" element={<OrderHistory />} />
              </Route>

              {/* Shop Pages */}
              <Route path="/danh-muc-san-pham" element={<CollectionsPage />} />
              <Route
                path="/danh-muc-san-pham/:collectionSlug"
                element={<CollectionDetail />}
              />
              <Route
                path="/danh-muc-san-pham/:collectionSlug/:productId"
                element={<ProductDetail />}
              />
              <Route path="/gio-hang" element={<CartPage />} />
              <Route path="/thanh-toan" element={<Checkout />} />
              <Route path="/tim-kiem" element={<SearchPage />} />
              <Route path="/cam-on" element={<ThankYou />} />
              <Route path="/gioi-thieu" element={<AboutPage />} />
              <Route path="/lien-he" element={<ContactPage />} />
              <Route path="/vnpay-return" element={<VNPayReturn />} />
              <Route path="/loi-thanh-toan" element={<PaymentFailed />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/productsizes" element={<ProductSizePage />} />
            <Route path="/admin/support" element={<AdminSupportChatPage />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/categories" element={<Categories />} />
            <Route path="/admin/products" element={<Products />} />
            <Route path="/admin/orders" element={<Orders />} />
            <Route path="/admin/discounts" element={<Discounts />} />

            {/* Support ngoài admin */}
            <Route path="/support" element={<SupportPage />} />

            {/* 404 */}
            <Route
              path="*"
              element={
                <h1 className="text-center mt-10">404 - Page Not Found</h1>
              }
            />
          </Routes>

          {!isAdminRoute && <Footer />}

          {/* Toast container */}
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="colored"
          />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
