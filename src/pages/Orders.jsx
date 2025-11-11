export default function Orders({ placedOrders }) {
  if (placedOrders.length === 0) {
    return <p className="p-6 text-center">You have not placed any orders yet.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Your Orders</h2>

      {placedOrders.map((order) => (
        <div key={order.id} className="mb-8 border p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Order ID: {order.id}</h3>
          <p className="mb-1">Date: {order.date}</p>
          <p className="mb-2">Customer: {order.customer.name}</p>
          <ul className="mb-2">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span>{item.name} x {item.quantity || 1}</span>
                <span>₹{item.price * (item.quantity || 1)}</span>
              </li>
            ))}
          </ul>
          <p className="font-bold text-right">Total: ₹{order.total}</p>
        </div>
      ))}
    </div>
  );
}
