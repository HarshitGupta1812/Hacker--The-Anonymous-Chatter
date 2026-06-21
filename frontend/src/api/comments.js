import api from "./axiosInstance";

export const getComments = (noteId) => api.get (`/comments/${noteId}`);
export const createComment = (noteId, data) => api.post (`/comments/${noteId}`, data);
export const likeComment = (id) => api.patch (`/comments/${id}/like`);
export const deleteComment = (id) => api.delete(`/comments/${id}`);