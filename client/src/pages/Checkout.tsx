import { useRef, useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import {
  useCreateOrderMutation,
  useConfirmPaymentMutation,
} from "../../redux/api/orderApi";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLIC_KEY || "your-public-key-here"
);

import "../styles/checkout.css";

const CheckOutForm = ({ clientSecret, orderId }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmPayment] = useConfirmPaymentMutation();

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: "http://localhost:5173/success" },
    });

    if (error) {
      setErrorMessage(error.message || "An error occurred");
      setIsProcessing(false);
      return;
    }

    localStorage.setItem("paymentIntentId", paymentIntent.id);
    localStorage.setItem("orderId", orderId.toString());

    setErrorMessage(null);
    setIsProcessing(false);
  };

  return (
    <div className="checkout-container">
      <form onSubmit={submitHandler}>
        <PaymentElement />
        <button disabled={isProcessing || !stripe}>
          {isProcessing ? "Processing..." : "Pay"}
        </button>
        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </form>
    </div>
  );
};

const Checkout = () => {
  const { shippingId } = useParams();
  const location = useLocation();
  const [clientSecret, setClientSecret] = useState("");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [createOrder] = useCreateOrderMutation();
  const [confirmPayment] = useConfirmPaymentMutation();
  const orderCreated = useRef(false); // ✅ Prevent duplicate order creation

  const handleCreateOrder = async () => {
    if (!shippingId || orderCreated.current) return; // ✅ Prevent multiple API calls
    orderCreated.current = true;

    try {
      const response = await createOrder(shippingId).unwrap();
      console.log("✅ Order Created:", response);

      setClientSecret(response.clientSecret);
      setOrderId(response.orderId);
      localStorage.setItem("orderId", response.orderId.toString());
    } catch (error) {
      console.error("❌ Error creating order:", error);
    }
  };

  useEffect(() => {
    handleCreateOrder();
  }, [shippingId]);

  // Handle payment confirmation after redirect
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const paymentIntentId = queryParams.get("payment_intent");
    const redirectStatus = queryParams.get("redirect_status");
    const storedOrderId = localStorage.getItem("orderId");

    if (paymentIntentId && redirectStatus === "succeeded" && storedOrderId) {
      console.log("✅ Payment Success. Confirming in Backend...");

      confirmPayment({
        paymentIntentId,
        paymentMethodId: "pm_card_visa",
        orderId: Number(storedOrderId),
      });

      localStorage.removeItem("paymentIntentId");
      localStorage.removeItem("orderId");
    }
  }, [location, confirmPayment]);

  return (
    <>
      {!clientSecret ? (
        <button onClick={handleCreateOrder}>Create Order</button>
      ) : (
        <Elements options={{ clientSecret }} stripe={stripePromise}>
          {orderId && (
            <CheckOutForm clientSecret={clientSecret} orderId={orderId} />
          )}
        </Elements>
      )}
    </>
  );
};

export default Checkout;
