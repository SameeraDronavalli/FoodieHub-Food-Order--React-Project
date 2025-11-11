

import menu from "../data/menu"; //  menu data array

export default function MenuItems({ cart, setCart }) {
  const handleAdd = (item) => {
    // Check if item already in cart
    const exist = cart.find((cartItem) => cartItem.id === item.id);

    if (exist) {
      // Increase quantity if exists
      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      setCart(updatedCart);
    } else {
      // Add new item with quantity 1
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div className="px-6 py-10">
      <h2 className="text-3xl font-semibold text-center mb-8 text-gray-800">
        🍽️ Our Popular Dishes
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {menu.map((item) => (
          <div key={item.id} className="border rounded p-4 shadow">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded" />
            <h3 className="mt-2 font-semibold">{item.name}</h3>
            <p className="text-red-600 font-bold">₹{item.price}</p>
            <button
              onClick={() => handleAdd(item)}
              className="mt-2 bg-red-500 text-white py-1 px-3 rounded hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}