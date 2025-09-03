import { useEffect, useState } from "react";
import {
  FaSearch,
  FaShoppingBag,
  FaSignInAlt,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CartReducerInitialState } from "../types/reducerType";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { logoutUser } from "../../redux/reducer/userReducer";
import { useDispatch } from "react-redux";
import { useLogoutUserMutation } from "../../redux/api/registerAPI";
import { useGetCartItemsQuery } from "../../redux/api/cartApi";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [logoutUserFromApp] = useLogoutUserMutation();

  const {
    data: CartData,
    refetch,
    isLoading: cartLoading,
    error: cartError,
  } = useGetCartItemsQuery();

  const token = useSelector((state: RootState) => state.user.token);
  const handleLogout = async () => {
    try {
      if (token) {
        await logoutUserFromApp(token).unwrap(); // Call API to log out from backend
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }

    dispatch(logoutUser()); // Clear Redux state and localStorage
    navigate("/login"); // Redirect to login page
  };
  return (
    <nav className="header">
      <Link to="/" className="logo-link">
        <img src="/logo.png" alt="Logo" className="logo" />
        <span className="company-name">Ecommerce</span>
      </Link>
      <div className="header-links">
        <Link onClick={() => setIsOpen(false)} to={"/"}>
          HOME
        </Link>
        <Link onClick={() => setIsOpen(false)} to={"/search"}>
          <FaSearch />
        </Link>
        <Link
          onClick={() => setIsOpen(false)}
          to={"/cart"}
          className="cart-link"
        >
          <FaShoppingBag />
          {!cartLoading && CartData?.length > 0 && (
            <span className="cart-badge">{CartData.length}</span>
          )}
        </Link>

        {token ? (
          <>
            <button onClick={() => setIsOpen((prev) => !prev)}>
              <FaUser />
            </button>
            <dialog open={isOpen}>
              <div>
                <Link onClick={() => setIsOpen(false)} to="/orders">
                  Orders
                </Link>
                <Link onClick={() => setIsOpen(false)} to="/profile">
                  Profile
                </Link>
                <button onClick={handleLogout}>
                  <FaSignOutAlt />
                </button>
              </div>
            </dialog>
          </>
        ) : (
          <Link to={"/login"}>
            <FaSignInAlt />
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Header;
