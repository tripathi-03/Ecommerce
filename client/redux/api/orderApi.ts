import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (shippingId) => ({
        url: "/orders",
        method: "POST",
        body: { shippingId },
      }),
    }),
    confirmPayment: builder.mutation({
      query: ({ paymentIntentId, paymentMethodId, orderId }) => ({
        url: "/orders/confirm-payment",
        method: "POST",
        body: { paymentIntentId, paymentMethodId, orderId },
      }),
    }),
    getUserOrders: builder.query({
      query: () => "/orders/user", // Your API endpoint
    }),
    getOrderDetails: builder.query({
      query: (orderId) => `/orders/${orderId}`,
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useConfirmPaymentMutation,
  useGetUserOrdersQuery,
  useGetOrderDetailsQuery,
} = orderApi;
