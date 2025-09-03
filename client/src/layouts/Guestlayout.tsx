import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store"; // Adjust the path to your store file
import GuestHeader from "../components/GuestHeader";

const GuestLayout: React.FC = () => {
  const navigate = useNavigate();

  // Accessing the user state from Redux
  const user = useSelector((state: RootState) => state.user.user);
  const token = useSelector((state: RootState) => state.user.token);

  // If user is logged in, redirect to the home page
  useEffect(() => {
    if (user && token) {
      navigate("/"); // Redirect to home if logged in
    }
  }, [user, token, navigate]);

  // If user is not logged in, render the Outlet (nested routes for login/register)
  return (
    <>
      <Outlet />
    </>
  );
};

export default GuestLayout;
