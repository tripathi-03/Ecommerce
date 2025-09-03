import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AllProductsResponse } from "../../src/types/api-types";

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  title: string;
  price: string; // Keeping as string since the API returns it this way
  description: string;
  categoryId: number;
  image: string;
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  category: Category;
}

export const productAPI = createApi({
  reducerPath: "productAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token"); // Get token from localStorage
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // Fetch all products with optional filters
    fetchAllProducts: builder.query<
      AllProductsResponse,
      {
        name?: string;
        maxPrice?: number;
        minPrice?: number;
        categoryId?: number;
        page?: number;
        limit?: number;
        sortBy?: string;
        sortOrder?: "ASC" | "DESC";
      }
    >({
      query: ({
        name,
        maxPrice,
        minPrice,
        categoryId,
        page = 1,
        limit = 10,
        sortBy = "createdAt",
        sortOrder = "DESC",
      }) => {
        const params = new URLSearchParams();

        if (name) params.append("name", name);
        if (maxPrice) params.append("maxPrice", maxPrice.toString());
        if (minPrice) params.append("minPrice", minPrice.toString());
        if (categoryId) params.append("categoryId", categoryId.toString());
        params.append("page", page.toString());
        params.append("limit", limit.toString());
        params.append("sortBy", sortBy);
        params.append("sortOrder", sortOrder);

        return `products?${params.toString()}`; // Append parameters to API URL
      },
    }),

    // Fetch all categories
    fetchCategories: builder.query<string[], void>({
      query: () => "categories", // Append `/categories`
    }),
    getProductById: builder.query<Product, number>({
      query: (productId) => `/products/${productId}`, // GET request with productId in URL
    }),
  }),
});

export const {
  useFetchAllProductsQuery,
  useFetchCategoriesQuery,
  useGetProductByIdQuery,
} = productAPI;
