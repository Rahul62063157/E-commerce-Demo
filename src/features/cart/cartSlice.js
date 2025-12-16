import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    // items array stores minimal info: { productId, quantity, price }
    items: [], 
  },
  reducers: {
    addToCart: (state, action) => {
      const { id, price } = action.payload;
      const existingItem = state.items.find(item => item.productId === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // Add new item with quantity 1
        state.items.push({ productId: id, quantity: 1, price });
      }
    },
    removeFromCart: (state, action) => {
      const { id } = action.payload;
      const existingItem = state.items.find(item => item.productId === id);

      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      } else {
        // If quantity is 1, remove the item entirely
        state.items = state.items.filter(item => item.productId !== id);
      }
    },
    clearCart: (state) => {
      state.items = [];
    }
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;