

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout({ cartItems, setCart, placedOrders, setPlacedOrders }) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill all fields");
      return;
    }

    // Create an order object with details
    const newOrder = {
      id: Date.now(), // unique id
      items: cartItems,
      total,
      customer: { ...formData },
      date: new Date().toLocaleString(),
    };

    // Add new order to placedOrders array
    setPlacedOrders([...placedOrders, newOrder]);

    setCart([]);  // clear cart after placing order

    alert(`Order placed! Total: ₹${total}\nThank you, ${formData.name}!`);

    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-10">
      {/* your form UI */}
      <button
  onClick={() => navigate(-1)} // this goes back to previous page
  className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
>
  ← Back
</button>

            <h2 className="text-2xl font-bold mb-4">Checkout</h2>

       <h3 className="font-semibold mb-2">Order Summary:</h3>
      <ul className="mb-4">
         {cartItems.map((item) => (
          <li key={item.id} className="flex justify-between mb-1">
            <span>{item.name}</span>
            <span>₹{item.price * (item.quantity || 1)}</span>
          </li>
        ))}
      </ul>
      <div className="font-bold mb-6 text-right">Total: ₹{total}</div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-green-700"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}
