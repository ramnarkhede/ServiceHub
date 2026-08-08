import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { registerProvider } from "../../features/provider/providerThunk";
import { updateUser } from "../../features/auth/authSlice";

export default function ProviderRegister() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.provider
  );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",

    experience: "",
    skills: "",
    serviceArea: "",

    address: "",
    city: "",
    state: "",
    pincode: "",

    bio: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    // -----------------------------
    // VALIDATION
    // -----------------------------

    if (!form.name.trim()) {
      return toast.error("Name is required");
    }

    if (!form.email.trim()) {
      return toast.error("Email is required");
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return toast.error("Enter a valid email");
    }

    if (!form.phone.trim()) {
      return toast.error("Phone number is required");
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      return toast.error(
        "Phone number must contain 10 digits"
      );
    }

    if (form.password.length < 6) {
      return toast.error(
        "Password must contain at least 6 characters"
      );
    }

    if (
      form.password !==
      form.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match"
      );
    }

    if (!form.experience) {
      return toast.error(
        "Experience is required"
      );
    }

    if (!form.skills.trim()) {
      return toast.error(
        "Please enter your skills"
      );
    }

    if (!form.city.trim()) {
      return toast.error("City is required");
    }

    if (!form.state.trim()) {
      return toast.error("State is required");
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      return toast.error(
        "Pincode must contain 6 digits"
      );
    }

    // -----------------------------
    // PREPARE DATA
    // -----------------------------

    const providerData = {
      name: form.name.trim(),

      email: form.email.trim().toLowerCase(),

      phone: form.phone.trim(),

      password: form.password,

      address: form.address.trim(),

      city: form.city.trim(),

      state: form.state.trim(),

      pincode: form.pincode.trim(),

      experience: Number(form.experience),

      serviceArea:
        form.serviceArea.trim(),

      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),

      bio: form.bio.trim(),
    };

    // -----------------------------
    // REGISTER
    // -----------------------------

    const result = await dispatch(
      registerProvider(providerData)
    );

    if (
      registerProvider.fulfilled.match(result)
    ) {
      // Update auth Redux state
      dispatch(
        updateUser(result.payload.user)
      );

      toast.success(
        "Provider account created successfully!"
      );

      navigate(
        "/provider/dashboard",
        {
          replace: true,
        }
      );
    } else {
      toast.error(
        result.payload ||
          "Provider registration failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        {/* HEADER */}

        <h1 className="text-3xl font-bold text-center mb-2">
          Become a Service Provider
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Join ServiceHub and start providing
          your services to customers.
        </p>

        <form
          onSubmit={submitHandler}
          className="space-y-8"
        >

          {/* ========================= */}
          {/* BASIC INFORMATION */}
          {/* ========================= */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                name="name"
                value={form.name}
                onChange={changeHandler}
                placeholder="Full Name"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={changeHandler}
                placeholder="Email Address"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={changeHandler}
                placeholder="Phone Number"
                maxLength={10}
                className="border rounded-lg p-3 w-full"
              />

              {/* PASSWORD */}

              <div className="relative">

                <input
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={form.password}
                  onChange={changeHandler}
                  placeholder="Password"
                  className="border rounded-lg p-3 w-full pr-20"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3 top-3 text-blue-600"
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="relative">

                <input
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={
                    form.confirmPassword
                  }
                  onChange={changeHandler}
                  placeholder="Confirm Password"
                  className="border rounded-lg p-3 w-full pr-20"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-3 top-3 text-blue-600"
                >
                  {showConfirmPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

          </section>


          {/* ========================= */}
          {/* PROFESSIONAL INFORMATION */}
          {/* ========================= */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Professional Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                name="experience"
                type="number"
                min="0"
                value={form.experience}
                onChange={changeHandler}
                placeholder="Experience (Years)"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="serviceArea"
                value={form.serviceArea}
                onChange={changeHandler}
                placeholder="Service Area"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="skills"
                value={form.skills}
                onChange={changeHandler}
                placeholder="Skills (comma separated)"
                className="border rounded-lg p-3 w-full md:col-span-2"
              />

              <textarea
                name="bio"
                value={form.bio}
                onChange={changeHandler}
                placeholder="Tell customers about yourself"
                rows={4}
                className="border rounded-lg p-3 w-full md:col-span-2"
              />

            </div>

          </section>


          {/* ========================= */}
          {/* LOCATION */}
          {/* ========================= */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Location
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                name="address"
                value={form.address}
                onChange={changeHandler}
                placeholder="Address"
                className="border rounded-lg p-3 w-full md:col-span-2"
              />

              <input
                name="city"
                value={form.city}
                onChange={changeHandler}
                placeholder="City"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="state"
                value={form.state}
                onChange={changeHandler}
                placeholder="State"
                className="border rounded-lg p-3 w-full"
              />

              <input
                name="pincode"
                value={form.pincode}
                onChange={changeHandler}
                placeholder="Pincode"
                maxLength={6}
                className="border rounded-lg p-3 w-full"
              />

            </div>

          </section>


          {/* ========================= */}
          {/* ERROR */}
          {/* ========================= */}

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg">
              {error}
            </div>
          )}


          {/* ========================= */}
          {/* SUBMIT */}
          {/* ========================= */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
          >
            {loading
              ? "Creating Provider Account..."
              : "Create Provider Account"}
          </button>

        </form>

      </div>

    </div>
  );
}