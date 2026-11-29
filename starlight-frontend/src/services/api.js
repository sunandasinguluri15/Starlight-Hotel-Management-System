
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// AUTOMATIC JWT TOKEN ATTACHMENT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("starlightToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// AUTH SERVICE
export const authAPI = {
  register: (userData) => api.post("/auth/register", userData),

  login: (userData) => api.post("/auth/login", userData),
};

// USER SERVICE
export const userAPI = {
  getUsers: () => api.get("/users/"),
};

// PROPERTY SERVICE
export const propertyAPI = {
  getProperties: () => api.get("/properties/"),

  createProperty: (propertyData) =>
    api.post("/properties", propertyData),
};

// ROOM SERVICE
export const roomAPI = {
  getRooms: () => api.get("/rooms/"),

  getRoomsByProperty: (propertyId) =>
    api.get(`/rooms/rooms/property/${propertyId}`),

  getAvailableRooms: (propertyId) =>
    api.get(`/rooms/rooms/available/${propertyId}`),

  createRoom: (roomData) =>
    api.post("/rooms/rooms", roomData),
};

// BOOKING SERVICE
export const bookingAPI = {
  getBookings: () => api.get("/bookings/"),

  getBookingById: (id) =>
    api.get(`/bookings/bookings/${id}`),

  createBooking: (bookingData) =>
    api.post("/bookings/bookings", bookingData),

  getUnavailableRoomIds: (propertyId, checkInDate, checkOutDate) =>
    api.get("/bookings/bookings/unavailable-rooms", {
      params: {
        propertyId,
        checkInDate,
        checkOutDate,
      },
    }),
};

// PAYMENT SERVICE
export const paymentAPI = {
  getPayments: () => api.get("/payments/"),

  createPayment: (paymentData) =>
    api.post("/payments/payments", paymentData),
};

// NOTIFICATION SERVICE
export const notificationAPI = {
  getNotifications: () => api.get("/notifications/"),

  createNotification: (notificationData) =>
    api.post("/notifications", notificationData),
};

export default api;
