import api from "../../api/axios";

export const createPayment = (bookingId) =>
  api.post("/payments/create-order", {
    bookingId,
  });