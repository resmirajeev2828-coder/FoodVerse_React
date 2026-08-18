import axios from "axios";

const api = axios.create({
  baseURL: "https://foodverse-django.onrender.com",
  withCredentials: true,
});

export default api;