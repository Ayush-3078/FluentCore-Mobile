import { api } from "@/api/client";

export const profileApi = {
  fetchUser: (id) => api.get(`/api/users/${id}`),
  updateUser: (id, payload) => api.put(`/api/users/${id}`, payload),
};
