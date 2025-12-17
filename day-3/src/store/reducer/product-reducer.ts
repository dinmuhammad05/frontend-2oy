import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Product {
  id: string;
  title: string;
}

interface InitialState {
  products: Product[];
  count: number;
}

const initialState: InitialState = {
  products: [],
  count: 0,
};

const product = createSlice({
  initialState,
  name: "product",
  reducers: {
    add: (state, action: PayloadAction<Product>) => {
      return { ...state, products: [...state.products, action.payload] };
    },
  },
});

export default product.reducer;

export const { add } = product.actions;
