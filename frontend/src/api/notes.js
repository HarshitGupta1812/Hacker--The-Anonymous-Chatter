import api from "./axiosInstance";

export const getNotes = () => api.get("/notes");
export const createNote = (data) => api.post("/notes", data);
export const likeNote = (id) => api.patch (`/notes/${id}/like`);
export const deleteNote = (id) => api.delete (`notes/${id}`);