import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRegisterUserMutation } from "../../redux/api/registerAPI";
import "/src/styles/login.css";
import toast from "react-hot-toast";
import "../styles/logo.css";

// Validation schema using Yup
const schema = yup
  .object({
    name: yup
      .string()
      .required("Name is Required")
      .max(20, "Name must not exceed 20 Character"),
    email: yup
      .string()
      .email("Invalid email address")
      .required("Email is required"),
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(12, "Password must not exceed 12 characters")
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  })
  .required();

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function SignUp() {
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const onSubmit = async (data: FormData) => {
    try {
      const { name, email, password } = data;
      await registerUser({ name, email, password }).unwrap();

      toast.success("User Registered Successfully");

      // Navigate to login or dashboard
      navigate("/login");
    } catch (error:any) {
      toast.error(error?.data?.message || "Registration failed");
    }
  };

  // Setup form validation with react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  return (
    <>
      <div className="logo-container">
        <img src="logo.png" alt="Logo" className="logox" />
        <h1 className="logo-text">Ecommerce</h1>
      </div>
      <div style={{ marginLeft: "40%", marginTop: "100px" }}>
        <main>
          <h1 className="heading">Sign Up</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-container">
              <label>Name</label>
              <input
                type="text"
                className={`input ${errors.name ? "error" : ""}`}
                {...register("name")}
              />
              {errors.name && (
                <p className="error-message">{errors.name.message}</p>
              )}
            </div>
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

            <div className="input-container">
              <label>Confirm Password</label>
              <input
                type="password"
                className={`input ${errors.confirmPassword ? "error" : ""}`}
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="error-message">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div>
              <button type="submit" className="submit-btn" disabled={isLoading}>
                <span>{isLoading ? "Registering..." : "Sign up"}</span>
              </button>

              <p>Already Registered?</p>

              <Link to="/login">
                <span style={{ color: "blue" }}>Login here</span>
              </Link>
            </div>
          </form>
        </main>
      </div>
    </>
  );
}

export default SignUp;
