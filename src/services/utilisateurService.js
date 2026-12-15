import api from "./api";

export default {
  getAll(page = 1, limit = 10) {
    return api.get(`/utilisateurs?page=${page}&limit=${limit}`);
  },
  getById(id) {
    return api.get(`/utilisateurs/${id}`);
  },
  create(data) {
    return api.post("/utilisateurs/register", data);
  },
  update(id, data) {
    return api.put(`/utilisateurs/${id}`, data);
  },
  delete(id) {
    return api.delete(`/utilisateurs/${id}`);
  },
};