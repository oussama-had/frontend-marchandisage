import api from "./api";

export default {
  getAll(page = 1, limit = 10) {
    return api.get(`/produits?page=${page}&limit=${limit}`);
  },
  getById(id) {
    return api.get(`/produits/${id}`);
  },
  create(formData) {
    return api.post("/produits", formData);
  },
  update(id, formData) {
    return api.put(`/produits/${id}`, formData);
  },
  delete(id) {
    return api.delete(`/produits/${id}`);
  },
};