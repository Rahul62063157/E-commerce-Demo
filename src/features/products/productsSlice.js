import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialProducts = [
  { id: 'p1', name: 'Laptop Pro', price: 1200, stock: 5 },
  { id: 'p2', name: 'Wireless Mouse', price: 25, stock: 10 },
  { id: 'p3', name: 'Mechanical Keyboard', price: 150, stock: 3 },
  { id: 'p4', name: 'Laptop Pro', price: 1200, stock: 5 },
  { id: 'p5', name: 'Wireless Mouse', price: 25, stock: 10 },
  { id: 'p6', name: 'Mechanical Keyboard', price: 150, stock: 3 },
  { id: 'p7', name: 'Laptop Pro', price: 1200, stock: 5 },
  { id: 'p8', name: 'Wireless Mouse', price: 25, stock: 10 },
  { id: 'p9', name: 'Mechanical Keyboard', price: 150, stock: 3 },
  { id: 'p10', name: 'Laptop Pro', price: 1200, stock: 5 },
  { id: 'p11', name: 'Mechanical Keyboard', price: 150, stock: 3 },
  { id: 'p12', name: "loptop" , price: 223 , stock: 8},
  { id: 'p13', name: "mobile" , price:777 , stock:10},
];

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return initialProducts;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', 
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export default productsSlice.reducer;