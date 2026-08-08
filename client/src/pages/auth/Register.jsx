import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { registerUser } from "../../features/auth/authThunk";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, loading, error } = useSelector(
    (state) => state.auth
  );

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [validationError, setValidationError] =
    useState("");

  useEffect(() => {
    if (!user) return;

    switch (user.role) {
      case "admin":
        navigate("/admin/dashboard");
        break;

      case "provider":
        navigate("/provider/dashboard");
        break;

      default:
        navigate("/customer/dashboard");
    }
  }, [user, navigate]);

  const getPasswordStrength = () => {
    const password = form.password;

    if (password.length < 6) return "Weak";

    if (
      /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)
    )
      return "Strong";

    return "Medium";
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      return setValidationError("Name is required");
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      return setValidationError(
        "Enter a valid email"
      );
    }

    if (form.password.length < 6) {
      return setValidationError(
        "Password must be at least 6 characters"
      );
    }

    if (
      form.password !== form.confirmPassword
    ) {
      return setValidationError(
        "Passwords do not match"
      );
    }

    setValidationError("");

    dispatch(
      registerUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      })
    );
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={submitHandler}
        className="bg-white w-[450px] rounded-xl shadow-lg p-8"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h1>

        {(validationError || error) && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {validationError || error}
          </div>
        )}

        <input
          className="border p-3 w-full mb-4"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          className="border p-3 w-full mb-4"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          className="border p-3 w-full mb-4"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
        />

        <div className="relative mb-4">
          <input
            className="border p-3 w-full"
            type={
              showPassword ? "text" : "password"
            }
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button
            type="button"
            className="absolute right-3 top-3 text-sm"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <p className="text-sm mb-4">
          Password Strength:
          <span className="font-bold ml-2">
            {getPasswordStrength()}
          </span>
        </p>

        <input
          className="border p-3 w-full mb-5"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({
              ...form,
              confirmPassword: e.target.value,
            })
          }
        />

        <button
          disabled={loading}
          className="bg-blue-700 w-full text-white py-3 rounded"
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>

        <div className="text-center mt-5">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600"
          >
            Login
          </Link>
        </div>

        <div className="text-center mt-6">

          <p className="text-gray-600">
            Want to provide services?
          </p>

          <Link
            to="/provider/register"
            className="text-blue-700 font-semibold"
          >
            Register as a Service Provider
          </Link>

        </div>

      </form>

    </div>
  );
}