import api from "../../api/axios";

export const registerProviderAPI = (data) =>
  api.post("/auth/provider-register", data);