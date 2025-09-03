import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useGetOrderDetailsQuery } from "../../redux/api/orderApi";
import "../styles/orderDetail.css";

type OrderItemType = {
  orderItemId: number;
  orderId: number;
  productId: number;
  quantity: number;
  priceAtPurchase: string;
};

function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const {
    data: orderDetails,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);
  const [items, setItems] = useState<OrderItemType[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    if (orderDetails) setItems(orderDetails);
  }, [orderDetails]);

  if (isLoading) return <p>Loading order details...</p>;
  if (error) return <p>Error loading order details.</p>;

  return (
    <div className="container">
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
      <h1>Order Details (Order ID: {orderId})</h1>
      <table className="simple-table">
        <thead>
          <tr>
            <th>Order Item ID</th>
            <th>Product ID</th>
            <th>Quantity</th>
            <th>Price at Purchase</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.orderItemId}>
              <td>{item.orderItemId}</td>
              <td>{item.productId}</td>
              <td>{item.quantity}</td>
              <td>${item.priceAtPurchase}</td>
              <td>
                <Link to={`/product/${item.productId}`} className="view-link">
                  View Product
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderDetail;
