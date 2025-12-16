import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductList() {
  const dispatch = useDispatch();
  const productState = useSelector(state => state.products);
  const { items: products, status } = productState;

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <h2>Loading Products...</h2>;
  if (status === 'failed') return <h2>Error loading products!</h2>;

  return (
    <div style={{ padding: '20px', borderRight: '1px solid #ddd' }}>
      <h2>📚 Product Catalog</h2>
      {products.map(product => (
        <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', margin: '15px 0' }}>
          <h4>{product.name}</h4>
          <p>Price: **${product.price}**</p>
          <p>Stock: {product.stock}</p>
          <button 
            onClick={() => dispatch(addToCart({ id: product.id, price: product.price }))}
            disabled={product.stock === 0}
            style={{ padding: '8px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      ))}
    </div>
  );
}