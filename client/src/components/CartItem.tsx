import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { type CartItem } from "../types/products-types";
import { useGetProductByIdQuery } from "../../redux/api/productAPI";
import {
  useIncreaseQuantityMutation,
  useDecreaseQuantityMutation,
  useRemoveFromCartMutation,
  useGetPriceofCartQuery,
} from "../../redux/api/cartApi";

type CartItemProps = {
  cartItem: {
    productId: number;
    title: string;
    price: number;
    image: string;
    quantity: number;
    stock: number;
  };
};

function CartItem({ cartItem }: CartItemProps) {
  const { productId, title, price, quantity } = cartItem;

  // API Mutations
  const [increaseQuantity] = useIncreaseQuantityMutation();
  const [decreaseQuantity] = useDecreaseQuantityMutation();
  const [removeFromCart] = useRemoveFromCartMutation();
  const { data: priceData, refetch: refetchPrice } = useGetPriceofCartQuery("");

  // Fetch product details
  const { data, isLoading, isError } = useGetProductByIdQuery(productId);
  const backendUrl = "http://localhost:3000/";

  // Handlers
  const incrementHandler = async () => {
    try {
      await increaseQuantity({ productId }).unwrap();

      refetchPrice();
    } catch (error) {
      console.error("Error increasing quantity:", error);
    }
  };

  const decrementHandler = async () => {
    try {
      if (quantity > 1) {
        await decreaseQuantity({ productId }).unwrap();

        refetchPrice();
      }
    } catch (error) {
      console.error("Error decreasing quantity:", error);
    }
  };

  const removeHandler = async () => {
    try {
      await removeFromCart({ productId }).unwrap();

      refetchPrice();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  return (
    <div className="cart-item">
      <img src={`${backendUrl}${data?.image}`} alt={data?.title} />
      <article>
        <Link to={`/product/${productId}`}>{data?.title}</Link>
        <span>${price}</span>
      </article>
      <div>
        <button onClick={decrementHandler} disabled={quantity <= 1}>
          -
        </button>
        <p>{quantity}</p>
        <button onClick={incrementHandler}>+</button>
      </div>

      <button onClick={removeHandler}>
        <FaTrash />
      </button>
    </div>
  );
}

export default CartItem;
