import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { lazy, Suspense } from "react";
import { Skeleton } from "./components/Loader";
import UserLayout from "./layouts/Userlayout";
import Guestlayout from "./layouts/Guestlayout";
import Success from "./pages/Success";

const Home = lazy(() => import("./pages/Home"));
const Search = lazy(() => import("./pages/Search"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));

const Shipping = lazy(() => import("./pages/Shipping"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Orders = lazy(() => import("./pages/Orders"));
const OrderDetail = lazy(() => import("./pages/OrderDetail"));
const Profile = lazy(() => import("./pages/Profile"));
const CreateShippingAdd = lazy(() => import("./pages/CreateShipping"));
const EditShipping = lazy(() => import("./pages/EditshippingAddress"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

function App() {
  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <Suspense fallback={<Skeleton width="100vw" />}>
        <Routes>
          <Route element={<Guestlayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/*Logged In User Route*/}
          <Route element={<UserLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/pay/:shippingId" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/createShipping" element={<CreateShippingAdd />} />
            <Route path="/shipping/:id" element={<EditShipping />} />
            <Route path="/order/:orderId" element={<OrderDetail />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
            <Route path="/success" element={<Success />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
