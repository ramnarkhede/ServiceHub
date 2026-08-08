import api from "../../api/axios";

export const getAllServices = () =>
    api.get("/services");

export const getServiceById = (id) =>
    api.get(`/services/${id}`);