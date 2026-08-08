import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children }) {

  const {
    isAuthenticated,
    user,
    loading,
    initializing
  } = useSelector((state) => state.auth);

  // Restore session first
  if (initializing || loading) {

    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  }

  // Not logged in
  if (!isAuthenticated || !user) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }

  return children;
}