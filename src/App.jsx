
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Checkout from "./pages/CheckOut";
import MenuItems from "./pages/MenuItems";
import AdminLogin from "./pages/AdminLogin";
import CustomerLogin from "./pages/CustomerLogin";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [cart, setCart] = useState([]);
  const [placedOrders, setPlacedOrders] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setIsUserLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header
          isUserLoggedIn={isUserLoggedIn}
          isAdminLoggedIn={isAdminLoggedIn}
          handleLogout={handleLogout}
          cartItems={cart}
          placedOrders={placedOrders}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Customer Login */}
            <Route
              path="/login-user"
              element={<CustomerLogin setIsUserLoggedIn={setIsUserLoggedIn} />}
            />

            {/* Admin Login */}
            <Route
              path="/login-admin"
              element={<AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />}
            />

            {/* Protected Routes for Customer */}
            <Route
              path="/menu"
              element={
                isUserLoggedIn ? (
                  <MenuItems cart={cart} setCart={setCart} />
                ) : (
                  <Navigate to="/login-user" replace />
                )
              }
            />
            <Route
              path="/cart"
              element={
                isUserLoggedIn ? (
                  <Cart cart={cart} setCart={setCart} />
                ) : (
                  <Navigate to="/login-user" replace />
                )
              }
            />
            <Route
              path="/checkout"
              element={
                isUserLoggedIn ? (
                  <Checkout
                    cartItems={cart}
                    setCart={setCart}
                    placedOrders={placedOrders}
                    setPlacedOrders={setPlacedOrders}
                  />
                ) : (
                  <Navigate to="/login-user" replace />
                )
              }
            />
            <Route
              path="/orders"
              element={
                isUserLoggedIn ? (
                  <Orders placedOrders={placedOrders} />
                ) : (
                  <Navigate to="/login-user" replace />
                )
              }
            />

            {/* Protected Route for Admin */}
            <Route
              path="/admin/dashboard"
              element={
                isAdminLoggedIn ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/login-admin" replace />
                )
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
