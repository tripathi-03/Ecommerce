import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useFetchAllProductsQuery } from "../../redux/api/productAPI";
import { useAddToCartMutation } from "../../redux/api/cartApi";
import coverImage from "../assets/backgroundCover.jpg";
import { Skeleton } from "../components/Loader";
import ProductCard from "../components/ProductCard";

interface Product {
  id: number;
  title: string;
  price: number;
  stock: number;
  image?: string;
}

function Home() {
  const backendUrl = "http://localhost:3000/";

  const getImageUrl = (filePath: string) => {
    return `${backendUrl}${filePath}`;
  };

  const { data, isLoading, isError } = useFetchAllProductsQuery({});
  const [addToCart] = useAddToCartMutation();

  if (isError) {
    toast.error("Cannot Fetch the Products");
  }

  console.log(data);

  const addToCartHandler = async (id: number) => {
    try {
      await addToCart({ productId: id }).unwrap();
      toast.success("Item added to cart successfully!");
    } catch (error:any) {
      toast.error(error.data.message);
      console.error("Error:", error);
    }
  };

  return (
    <div className="home">
      <section
        style={{
          width: "100%",
          height: "18.75rem",
          margin: "auto",
          backgroundImage: `url(${coverImage})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />
      <h1>
        Latest Products
        <Link to="/search" className="findmore">
          More
        </Link>
      </h1>

      <main
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {isLoading ? (
          <Skeleton width="80vw" />
        ) : (
          data?.map((product, index) => {
            const image = getImageUrl(product.image);
            return (
              <ProductCard
                key={index}
                id={product.id}
                price={product.price}
                title={product.title}
                stock={product.stock}
                handler={() => addToCartHandler(product.id)} // ✅ Correct: Passes function reference
                image={image}
                quantity={1}
              />
            );
          })
        )}
      </main>
    </div>
  );
}

export default Home;
