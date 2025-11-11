
import { Link } from "react-router-dom";

export default function Header({
  isUserLoggedIn,
  isAdminLoggedIn,
  handleLogout,
  cartItems = [],
  placedOrders = [],
}) {
  return (
    <header
      className="sticky top-0 z-50 flex flex-col sm:flex-row justify-between items-center p-4 bg-red-600 text-white shadow-md"
    >
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-2 sm:mb-0">
        <Link to="/">🍴 FoodieHub</Link>
      </h1>

      {/* Navigation */}
      <nav className="flex gap-4 sm:gap-6 items-center text-sm sm:text-base">
        <Link to="/">Home</Link>

        {/* Customer Logged In */}
        {isUserLoggedIn && (
          <>
            <Link to="/menu">Menu</Link>

            {/* Cart */}
            <Link to="/cart" className="relative flex items-center">
              🛒 Cart
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-4 bg-yellow-400 text-black text-xs font-bold rounded-full px-1.5">
                  {cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)}
                </span>
              )}
            </Link>

            {/* Orders */}
            <Link to="/orders" className="relative flex items-center">
              📦 Orders
              {placedOrders.length > 0 && (
                <span className="absolute -top-1 -right-4 bg-yellow-400 text-black text-xs font-bold rounded-full px-1.5">
                  {placedOrders.length}
                </span>
              )}
            </Link>
          </>
        )}

        {/* Admin Logged In */}
        {isAdminLoggedIn && <Link to="/admin/dashboard">Dashboard</Link>}

        {/* Logout Button */}
        {(isUserLoggedIn || isAdminLoggedIn) && (
          <button
            onClick={handleLogout}
            className="hover:underline"
          >
            Logout
          </button>
        )}

        {/* Login Links if not logged in */}
        {!isUserLoggedIn && !isAdminLoggedIn && (
          <>
            <Link to="/login-user">User Login</Link>
            <Link to="/login-admin">Admin Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}
