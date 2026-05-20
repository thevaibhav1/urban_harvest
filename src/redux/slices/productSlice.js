import { createSlice } from '@reduxjs/toolkit';
import { mockProducts } from '../../utils/mockData';

const initialState = {
  products: mockProducts,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    }
  },
});

export const { deleteProduct } = productSlice.actions;
export default productSlice.reducer;
