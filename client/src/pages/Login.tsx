import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../styles/login.css";
import { setUser } from "../../redux/reducer/userReducer";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useLoginUserMutation } from "../../redux/api/registerAPI";
import "../styles/logo.css";
// Define validation schema with Yup
const schema = yup
  .object({
    email: yup
      .string()
      .email("Invalid email address")
      .required("Email is required"),
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(12, "Password must not exceed 12 characters")
      .required("Password is required"),
  })
  .required();

type FormData = {
  email: string;
  password: string;
};

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await loginUser(data).unwrap();
      toast.success("Login Successful");
      dispatch(
        dispatch(
          setUser({
            token: response.acess_token,
            email: response.data.email,
            userId: response.data.userId,
          })
        )
      );

      navigate("/");
      window.location.reload();
    } catch (error:any) {
      toast.error(error.data?.message || "Login failed");
    }
  };

  return (
    <div>
      <div className="logo-container">
        <img src="logo.png" alt="Logo" className="logox" />
        <h1 className="logo-text">Ecommerce</h1>
      </div>
      <div style={{ marginLeft: "40%", marginTop: "100px" }}>
        <main>
          <h1 className="heading">Login</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-container">
              <label>Email</label>
              <input
                type="text"
                className={`input ${errors.email ? "error" : ""}`}
                {...register("email")}
              />
              {errors.email && (
                <p className="error-message">{errors.email.message}</p>
              )}
            </div>

            <div className="input-container">
              <label>Password</label>
              <input
                type="password"
                className={`input ${errors.password ? "error" : ""}`}
                {...register("password")}
              />
              {errors.password && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>

            <div>
              <button type="submit" disabled={isLoading} className="submit-btn">
                <span>{isLoading ? "Signing..." : "Sign in"}</span>
              </button>

              <Link to="/register">
                <span style={{ color: "blue" }}>Not Registered Yet?</span>
              </Link>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Login;
