import api from "./axiosInstance";

export function signupUser(userData) {
  return api.post("/auth/signup", userData);
}

export function loginUser(credentials) {
  return api.post("/auth/login", credentials);
}

export function logoutUser() {
  return api.post("/auth/logout");
}

export function getCurrentUser() {
  return api.get("/auth/me");
}

export function deleteAccount() {
  return api.delete("/auth/me");
}
