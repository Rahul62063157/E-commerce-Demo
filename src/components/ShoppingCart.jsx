import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../features/cart/cartSlice';

export default function ShoppingCart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  // Simple calculation of total price
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>🛒 Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. Start adding some products!</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map(item => (
              <li key={item.productId} style={{ margin: '10px 0', borderBottom: '1px dotted #eee', paddingBottom: '5px' }}>
                <span style={{ fontWeight: 'bold' }}>Product ID: {item.productId}</span> - Quantity: **{item.quantity}**
                <button 
                  onClick={() => dispatch(removeFromCart({ id: item.productId }))}
                  style={{ marginLeft: '15px', cursor: 'pointer', backgroundColor: '#f44336', color: 'white', border: 'none' }}
                >
                  - (Remove 1)
                </button>
              </li>
            ))}
          </ul>
          <h3 style={{ marginTop: '20px' }}>Order Total: ${cartTotal.toFixed(2)}</h3>
          <button 
            onClick={() => {
                alert(`Checking out $${cartTotal.toFixed(2)}!`);
                dispatch(clearCart());
            }}
            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none' }}
          >
            Complete Checkout
          </button>
        </>
      )}
    </div>
  );
}