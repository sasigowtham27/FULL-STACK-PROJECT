import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://full-stack-project-2-86nr.onrender.com/api",
});

export default api;
