import React from 'react';
import { useSelector } from 'react-redux';

const Cart = () => {
  const count = useSelector((state) => state.cart.items.length);
  return (
    <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg">
      🛒 Cart: {count}
    </div>
  );
};

export default Cart;
