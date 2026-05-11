import apiClient from "./client";

export const createBooking = async (bookingData) => {
  const response = await apiClient.post("/bookings", bookingData);
  return response.data;
};

export const getMyBookings = async () => {
  const response = await apiClient.get("/bookings/my");
  return response.data;
};

export const getOwnerBookings = async () => {
  const response = await apiClient.get("/bookings/owner");
  return response.data;
};

export const updateBookingStatus = async (id, status) => {
  const response = await apiClient.patch(`/bookings/${id}/status`, { status });
  return response.data;
};