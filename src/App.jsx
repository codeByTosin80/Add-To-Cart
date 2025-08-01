import React from 'react';
import ProductListPage from './pages/ProductListPage';
import Cart from './components/Cart';

const App = () => {
  return (
    <div className="relative">
      <Cart />
      <ProductListPage />
    </div>
  );
};

export default App;
