import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Skeleton } from "../components/Loader";
import ProductCard from "../components/ProductCard";

import {
  useFetchAllProductsQuery,
  useFetchCategoriesQuery,
} from "../../redux/api/productAPI";
import { useAddToCartMutation } from "../../redux/api/cartApi";

function Search() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [sortOrder, setSort] = useState<"ASC" | "DESC">();
  const [maxPrice, setMaxPrice] = useState<number>();
  const [category, setCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerpage = 6;

  const backendUrl = "http://localhost:3000/";

  const getImageUrl = (filePath: string) => {
    return `${backendUrl}${filePath}`; // Full URL
  };

  // Fetch products using Redux API
  const { data, error, isLoading } = useFetchAllProductsQuery({
    name: search,
    maxPrice,
    categoryId: category ? Number(category) : undefined,
    page: currentPage,
    limit: 10, // Ensure pagination works
    sortBy: "price",
    sortOrder: sortOrder,
  });

  console.log(data);
  // Fetch categories dynamically
  const { data: categories, isLoading: categoriesLoading } =
    useFetchCategoriesQuery();
  const [addToCart] = useAddToCartMutation();

  // Products List

  const totalPages = Math.max(1, Math.ceil((data?.length || 0) / rowsPerpage));

  // Add to cart handler
  const addToCartHandler = async (id: number) => {
    try {
      await addToCart({ productId: id }).unwrap();
      toast.success("Item added to cart successfully!");
    } catch (error) {
      toast.error(error.data.message);
      console.error("Error:", error);
    }
  };

  return (
    <div className="product-search-page">
      <aside>
        <h2>Filter</h2>
        <div>
          <h4>Sort</h4>
          <select value={sortOrder} onChange={(e) => setSort(e.target.value)}>
            <option value="">None</option>
            <option value="ASC">Price (Low to High)</option>
            <option value="DESC">Price (High to Low)</option>
          </select>
        </div>
        <div>
          <h4>Max Price: {maxPrice || ""}</h4>
          <input
            type="range"
            min={0}
            max={1000}
            value={maxPrice || 0}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
        <div>
          <h4>Category</h4>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            {categoriesLoading ? (
              <option disabled>Loading...</option>
            ) : (
              categories?.map((cat, index) => (
                <option key={index} value={cat.id}>
                  {cat.name}
                </option>
              ))
            )}
          </select>
        </div>
      </aside>

      <main>
        <h1>Products</h1>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="search-product-list">
          {isLoading ? (
            <Skeleton width="80vw" />
          ) : error ? (
            <h3 className="red">Failed to load products</h3>
          ) : data.length > 0 ? (
            data.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                price={product.price}
                title={product.title}
                stock={product.stock}
                quantity={1}
                handler={() => addToCartHandler(product.id)}
                image={getImageUrl(product.image)}
              />
            ))
          ) : (
            <h3 className="red">No Products Found</h3>
          )}
        </div>

        <article>
          <button
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          >
            Prev
          </button>
          <span>
            {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
          >
            Next
          </button>
        </article>
      </main>
    </div>
  );
}

export default Search;
