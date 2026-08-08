import api from "../../api/axios";

export const getProfileAPI = () =>
  api.get("/users/profile");

export const updateProfileAPI = (formData) =>
  api.put(
    "/users/profile",
    formData
  );
  export const changePasswordAPI = (data) =>
  api.put("/users/change-password", data);