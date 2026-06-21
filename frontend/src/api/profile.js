import api from "./axiosInstance";

export const getProfile = (username) => api.get(`/profile/${username}`);
export const updateProfile = (data) => api.patch ("/profile/me", data);