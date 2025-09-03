import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import Header from "../components/Header";

const UserLayout: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user.userId);
  const token = useSelector((state: RootState) => state.user.token);

  // Redirect to login only for authenticated routes
  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
    }
  }, [user, token, navigate]);

  if (!user || !token) {
    return null; // Prevent rendering if unauthenticated
  }

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default UserLayout;
