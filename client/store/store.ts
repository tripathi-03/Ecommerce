import { configureStore } from "@reduxjs/toolkit";
import { productAPI } from "../redux/api/productAPI";
import { cartReducer } from "../redux/reducer/cartReducer";
import userReducer from "../redux/reducer/userReducer";
import { authAPI } from "../redux/api/registerAPI";
import { cartApi } from "../redux/api/cartApi";
import { shippingApi } from "../redux/api/shippingAPi";
import { orderApi } from "../redux/api/orderApi";
import { userApi } from "../redux/api/userApi";
import { userMetaApi } from "../redux/api/userMetaApi";

export const store = configureStore({
  reducer: {
    [productAPI.reducerPath]: productAPI.reducer,
    [cartReducer.name]: cartReducer.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    user: userReducer, // Add the user reducer here
    [authAPI.reducerPath]: authAPI.reducer,
    [shippingApi.reducerPath]: shippingApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [userMetaApi.reducerPath]: userMetaApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productAPI.middleware,
      authAPI.middleware,
      cartApi.middleware,
      shippingApi.middleware,
      orderApi.middleware,
      userApi.middleware,
      userMetaApi.middleware
    ), // Correct usage
});

// Infer the `RootState` and `AppDispatch` types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
