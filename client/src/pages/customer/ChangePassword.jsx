import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import { changePassword } from "../../features/profile/profileThunk";

export default function ChangePassword() {

  const dispatch = useDispatch();

  const { loading } = useSelector(
    (state) => state.profile
  );

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrent, setShowCurrent] =
    useState(false);

  const [showNew, setShowNew] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);


  const changeHandler = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };


  const submitHandler = async (e) => {

    e.preventDefault();

    if (!form.currentPassword) {
      toast.error(
        "Current password is required"
      );
      return;
    }

    if (!form.newPassword) {
      toast.error(
        "New password is required"
      );
      return;
    }

    if (form.newPassword.length < 6) {
      toast.error(
        "New password must be at least 6 characters"
      );
      return;
    }

    if (
      form.newPassword !==
      form.confirmPassword
    ) {
      toast.error(
        "Passwords do not match"
      );
      return;
    }

    const result = await dispatch(
      changePassword({
        currentPassword:
          form.currentPassword,

        newPassword:
          form.newPassword,
      })
    );

    if (
      changePassword.fulfilled.match(result)
    ) {

      toast.success(
        "Password changed successfully"
      );

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } else {

      toast.error(
        result.payload ||
        "Password change failed"
      );

    }

  };


  return (
    <div className="max-w-xl mx-auto mt-10">

      <div className="bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Change Password
        </h1>


        <form
          onSubmit={submitHandler}
          className="space-y-5"
        >

          {/* Current Password */}

          <div>

            <label className="block mb-2 font-medium">
              Current Password
            </label>

            <div className="relative">

              <input
                type={
                  showCurrent
                    ? "text"
                    : "password"
                }
                name="currentPassword"
                value={
                  form.currentPassword
                }
                onChange={changeHandler}
                className="border rounded-lg p-3 w-full pr-20"
                placeholder="Enter current password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowCurrent(
                    !showCurrent
                  )
                }
                className="absolute right-3 top-3 text-sm text-blue-600"
              >
                {showCurrent
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* New Password */}

          <div>

            <label className="block mb-2 font-medium">
              New Password
            </label>

            <div className="relative">

              <input
                type={
                  showNew
                    ? "text"
                    : "password"
                }
                name="newPassword"
                value={
                  form.newPassword
                }
                onChange={changeHandler}
                className="border rounded-lg p-3 w-full pr-20"
                placeholder="Enter new password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowNew(!showNew)
                }
                className="absolute right-3 top-3 text-sm text-blue-600"
              >
                {showNew
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* Confirm Password */}

          <div>

            <label className="block mb-2 font-medium">
              Confirm New Password
            </label>

            <div className="relative">

              <input
                type={
                  showConfirm
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={
                  form.confirmPassword
                }
                onChange={changeHandler}
                className="border rounded-lg p-3 w-full pr-20"
                placeholder="Confirm new password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirm(
                    !showConfirm
                  )
                }
                className="absolute right-3 top-3 text-sm text-blue-600"
              >
                {showConfirm
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* Password Match */}

          {form.confirmPassword && (

            <p
              className={
                form.newPassword ===
                form.confirmPassword
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {form.newPassword ===
              form.confirmPassword
                ? "✓ Passwords match"
                : "✗ Passwords do not match"}
            </p>

          )}


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
          >

            {loading
              ? "Changing Password..."
              : "Change Password"}

          </button>

        </form>

      </div>

    </div>
  );
}