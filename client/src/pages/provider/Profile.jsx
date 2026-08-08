import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  getProfile,
  updateProfile,
} from "../../features/profile/profileThunk";

import { updateUser } from "../../features/auth/authSlice";

export default function Profile() {

  const dispatch = useDispatch();

  const {
    profile,
    loading,
  } = useSelector((state) => state.profile);

  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    bio: "",
    avatar: null,
  });

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {

    if (!profile) return;

    setForm({
      name: profile.name || "",
      phone: profile.phone || "",
      address: profile.address || "",
      city: profile.city || "",
      state: profile.state || "",
      pincode: profile.pincode || "",
      bio: profile.bio || "",
      avatar: null,
    });

    if (profile.avatar) {
      setPreview(
        `${import.meta.env.VITE_API_URL}${profile.avatar}`
      );
    }

  }, [profile]);

  const changeHandler = (e) => {

    const {
      name,
      value,
      files,
    } = e.target;

    if (name === "avatar") {

      const file = files?.[0];

      setForm((prev) => ({
        ...prev,
        avatar: file,
      }));

      if (file) {
        setPreview(
          URL.createObjectURL(file)
        );
      }

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {

    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }

    const data = new FormData();

    data.append("name", form.name);
    data.append("phone", form.phone);
    data.append("address", form.address);
    data.append("city", form.city);
    data.append("state", form.state);
    data.append("pincode", form.pincode);
    data.append("bio", form.bio);

    if (form.avatar) {
      data.append("avatar", form.avatar);
    }

    const result =
      await dispatch(updateProfile(data));

    if (
      updateProfile.fulfilled.match(result)
    ) {

      dispatch(
        updateUser(result.payload)
      );

      toast.success(
        "Profile updated successfully"
      );

    } else {

      toast.error(
        result.payload ||
        "Profile update failed"
      );

    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      <div className="bg-white shadow-lg rounded-2xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        {/* Avatar */}

        <div className="flex flex-col items-center mb-8">

          <img
            src={
              preview ||
              "https://placehold.co/150x150"
            }
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
          />

          <input
            type="file"
            name="avatar"
            accept="image/*"
            onChange={changeHandler}
            className="mt-4"
          />

        </div>

        <form
          onSubmit={submitHandler}
          className="space-y-6"
        >

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Personal Information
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
                name="phone"
                value={form.phone}
                onChange={changeHandler}
                placeholder="Phone Number"
                className="border rounded-lg p-3 w-full"
              />

            </div>

          </div>

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Address
            </h2>

            <input
              name="address"
              value={form.address}
              onChange={changeHandler}
              placeholder="Address"
              className="border rounded-lg p-3 w-full mb-4"
            />

            <div className="grid md:grid-cols-3 gap-4">

              <input
                name="city"
                value={form.city}
                onChange={changeHandler}
                placeholder="City"
                className="border rounded-lg p-3"
              />

              <input
                name="state"
                value={form.state}
                onChange={changeHandler}
                placeholder="State"
                className="border rounded-lg p-3"
              />

              <input
                name="pincode"
                value={form.pincode}
                onChange={changeHandler}
                placeholder="Pincode"
                className="border rounded-lg p-3"
              />

            </div>

          </div>

          <div>

            <h2 className="text-xl font-semibold mb-4">
              About Me
            </h2>

            <textarea
              name="bio"
              value={form.bio}
              onChange={changeHandler}
              rows={5}
              placeholder="Tell us about yourself..."
              className="border rounded-lg p-3 w-full"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
          >
            {loading
              ? "Saving..."
              : "Save Profile"}
          </button>

        </form>

      </div>

    </div>
  );
}