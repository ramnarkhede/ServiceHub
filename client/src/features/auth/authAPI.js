import api from "../../api/axios";

export const loginAPI = (data) =>
  api.post("/auth/login", data);

export const registerAPI = (data) =>
  api.post("/auth/register", data);

export const getCurrentUserAPI = () =>
  api.get("/auth/me");