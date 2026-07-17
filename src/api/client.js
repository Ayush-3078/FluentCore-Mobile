import axios from "axios";
import { Platform } from "react-native";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  (Platform.OS === "android"
    ? "http://10.0.2.2:8080"
    : "http://localhost:8080");

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

import { formatError } from "../utils/errorHandler";

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const formattedError = formatError(error);
    return Promise.reject(formattedError);
  }
);

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const authApi = {
  register: (payload) => api.post("/api/auth/register", payload),
  login: (payload) => api.post("/api/auth/login", payload),
  getUser: (id) => api.get(`/api/users/${id}`),
  updateUser: (id, payload) => api.put(`/api/users/${id}`, payload),
};

export const dashboardApi = {
  getDashboard: (userId) => api.get(`/api/dashboard/${userId}`),
};

export default api;
