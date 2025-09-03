import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const shippingApi = createApi({
  reducerPath: "shippingApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token"); // Get token from localStorage
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // Get all shipping addresses
    getShippingAddresses: builder.query({
      query: () => "/shippings",
    }),

    // Get a single shipping address by ID
    getShippingAddressById: builder.query({
      query: (id) => `/shippings/${id}`,
    }),

    // Create a new shipping address (POST)
    createShippingAddress: builder.mutation({
      query: (data) => ({
        url: "/shippings",
        method: "POST",
        body: data,
      }),
    }),

    // Update a shipping address (PATCH - Partial Update)
    updateShippingAddress: builder.mutation({
      query: ({ id, data }) => ({
        url: `/shippings/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),

    // Delete a shipping address by ID
    deleteShippingAddress: builder.mutation({
      query: (id) => ({
        url: `/shippings/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetShippingAddressesQuery,
  useGetShippingAddressByIdQuery,
  useCreateShippingAddressMutation,
  useUpdateShippingAddressMutation,
  useDeleteShippingAddressMutation,
} = shippingApi;
