import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { loadCurrentUser } from "./features/auth/authThunk";

export default function AppInitializer({ children }) {

  const dispatch = useDispatch();

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      dispatch(loadCurrentUser());
    } else {
      // No token
      // Redux should not remain initializing
    }

  }, [dispatch]);

  return children;
}