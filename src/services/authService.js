import api from "./api";

export default {
  login(credentials) {
    return api.post("/utilisateurs/login", credentials);
  },
  register(userData) {
    return api.post("/utilisateurs/register", userData);
  },
};