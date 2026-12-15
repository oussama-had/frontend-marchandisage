import api from "./api";

export default {
  getAll(page = 1, limit = 10) {
    return api.get(`/magasins?page=${page}&limit=${limit}`);
  },
  getById(id) {
    return api.get(`/magasins/${id}`);
  },
  create(data) {
    return api.post("/magasins", data);
  },
  update(id, data) {
    return api.put(`/magasins/${id}`, data);
  },
  delete(id) {
    return api.delete(`/magasins/${id}`);
  },
};