import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
  withCredentials: true, // when making requests to backend, include cookies.
});

export default api;
