import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartReducerInitialState } from "../../src/types/reducerType";
import { CartItem } from "../../src/types/products-types";

const cartItemsFromStorage = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems")!)
  : [];

const initialState: CartReducerInitialState = {
  loading: false,
  cartItems: cartItemsFromStorage,
  subtotal: 0,
  tax: 0,
  shippingCharges: 0,
  discount: 0,
  total: 0,
  shippingInfo: {
    address: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
  },
};

export const cartReducer = createSlice({
  name: "cartReducer",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      state.loading = true;
      const index = state.cartItems.findIndex((i) => {
        return i.id === action.payload.id;
      });
      if (index != -1) {
        state.cartItems[index] = action.payload;
      } else {
        state.cartItems.push(action.payload);
        localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
        state.loading = false;
      }
    },
    removeCartItem: (state, action: PayloadAction<number | string>) => {
      state.loading = true;
      state.cartItems = state.cartItems.filter((i) => i.id != action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
      state.loading = false;
    },

    calculatePrice: (state) => {
      let subtotal = 0;
      for (let i = 0; i < state.cartItems.length; i++) {
        subtotal =
          subtotal + state.cartItems[i].quantity * state.cartItems[i].price;
      }

      state.subtotal = Math.round(subtotal);
      state.shippingCharges =
        state.subtotal !== 0 ? (state.subtotal > 1000 ? 0 : 200) : 0;

      state.tax = Math.round(state.subtotal * 0.18);
      state.total =
        state.subtotal + state.tax + state.shippingCharges - state.discount;
    },

    addShippingInfo: (state, action) => {
      state.shippingInfo = action.payload;
    },
  },
});

export const { addToCart, removeCartItem, calculatePrice, addShippingInfo } =
  cartReducer.actions;
