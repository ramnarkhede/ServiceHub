import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PublicRoute({ children }) {

  const {
    isAuthenticated,
    user,
    loading
  } = useSelector((state) => state.auth);

  // While authentication is being restored
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  // No authenticated user
  if (!isAuthenticated || !user) {
    return children;
  }

  // Authenticated user
  switch (user.role) {

    case "admin":
      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      );

    case "provider":
      return (
        <Navigate
          to="/provider/dashboard"
          replace
        />
      );

    case "customer":
    default:
      return (
        <Navigate
          to="/customer/dashboard"
          replace
        />
      );
  }
}