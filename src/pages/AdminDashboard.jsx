
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([
    { id: 1, customer: "John Doe", item: "Veg Burger", status: "Preparing" },
    { id: 2, customer: "Emma Smith", item: "Pizza", status: "Delivered" },
    { id: 3, customer: "Liam Brown", item: "Pasta", status: "Pending" },
  ]);

  const updateStatus = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  //  Handle Logout
  const handleLogout = () => {
    if (onLogout) onLogout(); // reset login state in App.js
    navigate("/admin-login"); // redirect to login page
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      {/*  Header Bar with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-600">
          🍴 QuickBite Admin Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Total Orders</h2>
          <p className="text-2xl font-bold text-orange-500">{orders.length}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Active Orders</h2>
          <p className="text-2xl font-bold text-orange-500">
            {orders.filter((o) => o.status !== "Delivered").length}
          </p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Delivered</h2>
          <p className="text-2xl font-bold text-orange-500">
            {orders.filter((o) => o.status === "Delivered").length}
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Current Orders
        </h2>
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-orange-100 text-gray-700">
            <tr>
              <th className="p-2 text-left">Order ID</th>
              <th className="p-2 text-left">Customer</th>
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-orange-50 transition"
              >
                <td className="p-2">{order.id}</td>
                <td className="p-2">{order.customer}</td>
                <td className="p-2">{order.item}</td>
                <td
                  className={`p-2 font-medium ${
                    order.status === "Delivered"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {order.status}
                </td>
                <td className="p-2 text-center">
                  {order.status !== "Delivered" && (
                    <button
                      onClick={() => updateStatus(order.id, "Delivered")}
                      className="bg-orange-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-orange-600"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
