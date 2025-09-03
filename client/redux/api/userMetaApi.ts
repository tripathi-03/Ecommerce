// src/api/userMetaApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface UserMetaType {
  profilePic: string;
  addressLine1: string;
  country: string;
  state: string;
  district: string;
  pincode: string;
  mobileNumber: string;
}

export const userMetaApi = createApi({
  reducerPath: "userMetaApi",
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
    // Get User Meta
    getUserMeta: builder.query<UserMetaType, void>({
      query: () => "/users-meta/current",
    }),
    // Create User Meta
    createUserMeta: builder.mutation({
      query: (formData) => ({
        url: "/users-meta",
        method: "POST",
        body: formData,
      }),
    }),
    // Update User Meta
    updateUserMeta: builder.mutation<UserMetaType, Partial<UserMetaType>>({
      query: (userMeta) => ({
        url: "/users-meta/update-meta",
        method: "PATCH",
        body: userMeta,
      }),
    }),
  }),
});

export const {
  useGetUserMetaQuery,
  useCreateUserMetaMutation,
  useUpdateUserMetaMutation,
} = userMetaApi;
