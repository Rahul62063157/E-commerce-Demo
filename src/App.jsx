import React from 'react';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '30px' }}>
      <h1>Mini E-commerce Demo (React + Redux)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        <ProductList />
        <ShoppingCart />
      </div>
    </div>
  );
}