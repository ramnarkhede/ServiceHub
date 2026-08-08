import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../../features/auth/authSlice";

export default function DashboardNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-white shadow p-5 flex justify-between items-center">

      <div>
        <h1 className="text-2xl font-bold">
          {user?.role} Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome, {user?.name}
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </header>
  );
}