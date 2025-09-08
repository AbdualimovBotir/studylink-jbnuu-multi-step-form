// src/services/authService.js
import api from "./api.js"; // axios instance

// Admin login
export const login = async ({ email, password }) => {
  try {
    const res = await api.post("/admin/login", { email, password });
    const data = res.data;
    localStorage.setItem("token", data.token); // token saqlash
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

// Admin logout
export const logout = () => {
  localStorage.removeItem("token");
};

// Hozirgi adminni olish
export const getCurrentAdmin = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  // Token orqali real backend chaqiruvini qo‘shish mumkin
  return { email: "admin@example.com", isAdmin: true };
};
