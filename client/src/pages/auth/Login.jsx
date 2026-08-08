import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { loginUser } from "../../features/auth/authThunk";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const result = await dispatch(loginUser(form)).unwrap();

      // Login successful
      const user = result.user;

      if (user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (user.role === "provider") {
        navigate("/provider/dashboard", { replace: true });
      } else {
        navigate("/customer/dashboard", { replace: true });
      }

    } catch (error) {
      // Error is already stored in Redux
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-xl shadow-md w-[400px]"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
            {error}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <Button disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>

        <div className="text-center mt-5">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>
        </div>

        <div className="text-center mt-3">
          <Link
            to="/provider/register"
            className="text-green-600 font-semibold"
          >
            Register as Provider
          </Link>
        </div>

      </form>

    </div>
  );
}