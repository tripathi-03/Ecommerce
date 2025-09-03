import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import CartItem from "../../src/components/CartItem";

interface CartResponse {
  success: boolean;
  cartItems: CartItem[];
  subtotal: number;
  shippingCharges: number;
  tax: number;
  discount: number;
  total: number;
}

// Function to attach token in headers
const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:3000/carts",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token"); // Get token from localStorage
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery,
  tagTypes: ["Cart"], // Add this line

  endpoints: (builder) => ({
    // Fetch all cart items
    getCartItems: builder.query<CartResponse, void>({
      query: () => "/",
      providesTags: ["Cart"],
    }),

    // Add item to cart (productId as URL parameter)
    addToCart: builder.mutation<CartResponse, { productId: number }>({
      query: ({ productId }) => ({
        url: "/add",
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Cart"],
    }),

    // Increase quantity (productId as URL parameter)
    increaseQuantity: builder.mutation<CartResponse, { productId: number }>({
      query: ({ productId }) => ({
        url: `/increase/${productId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Cart"],
    }),

    // Decrease quantity (productId as URL parameter)
    decreaseQuantity: builder.mutation<CartResponse, { productId: number }>({
      query: ({ productId }) => ({
        url: `/decrease/${productId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Cart"],
    }),

    // Remove item from cart (productId as URL parameter)
    removeFromCart: builder.mutation<CartResponse, { productId: number }>({
      query: ({ productId }) => ({
        url: `/remove/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
    getPriceofCart: builder.query({
      query: () => ({
        url: `/price`,
        method: "GET",
      }),
    }),
  }),
});

// Export hooks
export const {
  useGetCartItemsQuery,
  useAddToCartMutation,
  useIncreaseQuantityMutation,
  useDecreaseQuantityMutation,
  useRemoveFromCartMutation,
  useGetPriceofCartQuery,
} = cartApi;
