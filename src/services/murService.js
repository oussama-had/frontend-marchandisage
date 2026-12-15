import api from "./api";

export default {
  getAll(page = 1, limit = 10) {
    return api.get(`/murs?page=${page}&limit=${limit}`);
  },
  getById(id) {
    return api.get(`/murs/${id}`);
  },
  create(formData) {
    return api.post("/murs", formData);
  },
  update(id, formData) {
    return api.put(`/murs/${id}`, formData);
  },
  delete(id) {
    return api.delete(`/murs/${id}`);
  },
};