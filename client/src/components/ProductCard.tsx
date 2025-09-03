import { FaPlus } from "react-icons/fa";
import { CartItem } from "../types/products-types";

type ProductsProps = {
  id: number;
  title: string;
  price: number;
  stock: number;
  image: string;
  quantity: number;
  handler: (cartItem: CartItem) => string | undefined;
};

function ProductCard({
  id,
  price,
  title,
  stock,
  quantity,
  handler,
  image,
}: ProductsProps) {
  return (
    <div className="productCard">
      <img src={`${image}`} alt={title}></img>
      <p>{title}</p>
      <span>${price}</span>

      <div>
        <button
          onClick={() => handler({ id, price, title, image, stock, quantity })}
        >
          <FaPlus />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
