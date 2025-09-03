import { Link } from "react-router-dom";
import {
  useGetCartItemsQuery,
  useGetPriceofCartQuery,
} from "../../redux/api/cartApi";
import CartItem from "../components/CartItem";
import { useEffect } from "react";

const Cart = () => {
  const {
    data: CartData,
    refetch,
    isLoading: cartLoading,
    error: cartError,
  } = useGetCartItemsQuery();

  const {
    data: CartPrice,
    isLoading: priceCartLoading,
    error: priceError,
    refetch: priceRefetch,
  } = useGetPriceofCartQuery("");

  useEffect(() => {
    refetch();
    priceRefetch();
  }, []);

  if (cartLoading || priceCartLoading) return <h1>Loading...</h1>;
  if (cartError || priceError) return <h1>Error loading cart</h1>;

  return (
    <div className="cart">
      <main>
        {CartData.length > 0 ? (
          CartData.map((item) => <CartItem key={item.id} cartItem={item} />)
        ) : (
          <h1>No Items Added</h1>
        )}
      </main>

      <aside>
        {!priceCartLoading}
        <p>
          <b>Total: ${CartPrice.toFixed(2)}</b>
        </p>
        <button />
        {CartData.length > 0 && <Link to="/shipping">Checkout</Link>}
      </aside>
    </div>
  );
};

export default Cart;
