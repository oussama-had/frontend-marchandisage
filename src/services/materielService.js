import api from "./api";

export default {
  getAll(page = 1, limit = 10) {
    return api.get(`/materiels?page=${page}&limit=${limit}`);
  },
  getById(id) {
    return api.get(`/materiels/${id}`);
  },
  create(data) {
    return api.post("/materiels", data);
  },
  update(id, data) {
    return api.put(`/materiels/${id}`, data);
  },
  delete(id) {
    return api.delete(`/materiels/${id}`);
  },
};