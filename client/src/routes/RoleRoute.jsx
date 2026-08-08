import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RoleRoute({
  allowedRoles,
  children
}) {

  const { user } = useSelector(
    (state) => state.auth
  );

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (!allowedRoles.includes(user.role)) {

    if (user.role === "admin") {
      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      );
    }

    if (user.role === "provider") {
      return (
        <Navigate
          to="/provider/dashboard"
          replace
        />
      );
    }

    return (
      <Navigate
        to="/customer/dashboard"
        replace
      />
    );
  }

  return children;
}