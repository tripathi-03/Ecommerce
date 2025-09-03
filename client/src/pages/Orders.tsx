import { ReactElement, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGetUserOrdersQuery } from "../../redux/api/orderApi";
import "../styles/orders.css";

type Datatype = {
  orderId: number;
  totalAmount: number;
  status: string;
  updatedAt: string;
  action: ReactElement;
};

function Orders() {
  const { data: orders, isLoading, error } = useGetUserOrdersQuery("");
  const [rows, setRows] = useState<Datatype[]>([]);
  const navigate = useNavigate();
  console.log(orders);

  useEffect(() => {
    if (orders) {
      const formattedOrders = orders?.data
        .map((order: any) => ({
          orderId: order?.orderId,
          totalAmount: order?.totalAmount,
          status: order?.status,
          updatedAt: new Date(order?.updatedAt).toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true, // AM/PM format
          }),
          action: <Link to={`/order/${order.orderId}`}>View</Link>,
        }))
        .reverse(); // Reverses the order for latest first
      setRows(formattedOrders);
    }
  }, [orders]);

  if (isLoading) return <p>Loading orders...</p>;
  if (error) return <p>Error loading orders.</p>;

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
      <h1>My Orders</h1>
      <table className="simple-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Order On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.orderId}>
              <td>{row.orderId}</td>
              <td>${row.totalAmount}</td>
              <td>{row.status}</td>
              <td>{row.updatedAt}</td>
              <td>{row.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
