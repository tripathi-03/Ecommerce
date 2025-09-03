import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../styles/success.css";

function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/"); // Redirect to home page after 5 seconds
      window.location.reload();
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="success-container">
      <h1>🎉 Your order is placed! Thank you for shopping with us.</h1>
      <p>You will be redirected to the homepage shortly.</p>
    </div>
  );
}

export default Success;
