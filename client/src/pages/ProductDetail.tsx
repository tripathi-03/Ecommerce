import { useNavigate, useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../../redux/api/productAPI";
import "../styles/productDetail.css";

type ProductType = {
  id: number;
  title: string;
  price: string;
  image: string;
  stock: number;
};

function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const {
    data: product,
    isLoading,
    error,
  } = useGetProductByIdQuery(Number(productId));
  const navigate = useNavigate();
  if (isLoading) return <p>Loading product details...</p>;
  if (error) return <p>Error loading product details.</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-container">
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "30px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          transition: "background-color 0.3s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#45A049")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
      >
        ← Back
      </button>
      <h1>{product.title}</h1>

      <img
        src={`http://localhost:3000/${product.image}`}
        alt={product.title}
        className="product-image"
      />

      <p className="price">Price: ${product.price}</p>
      <p className={`stock ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}>
        {product.stock > 0 ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

export default ProductDetail;
