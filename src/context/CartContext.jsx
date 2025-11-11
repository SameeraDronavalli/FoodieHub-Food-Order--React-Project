import React, { createContext, useReducer, useContext, useEffect } from "react";

const CartContext = createContext();

const initialState = { items: [], total: 0 };

function reducer(state, action) {
  switch(action.type) {
    case "ADD":
      const found = state.items.find(i => i.id === action.item.id);
      if (found) {
        return {
          ...state,
          items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty+1 } : i)
        };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    case "REMOVE":
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case "UPDATE_QTY":
      return { ...state, items: state.items.map(i => i.id===action.id ? {...i, qty: action.qty} : i) };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : init;
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  const total = state.items.reduce((s,i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ state: { ...state, total }, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
