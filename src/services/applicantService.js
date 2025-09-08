import api from "./api";

// Barcha abituriyentlarni olish
export const getApplicants = async () => {
  const res = await api.get("/applicants");
  return res.data;
};

// Bitta abituriyentni olish
export const getApplicantById = async (id) => {
  const res = await api.get(`/applicants/${id}`);
  return res.data;
};

// Yangi abituriyent qo‘shish
export const createApplicant = async (data) => {
  const res = await api.post("/applicants", data);
  return res.data;
};

// Abituriyentni yangilash
export const updateApplicant = async (id, data) => {
  const res = await api.put(`/applicants/${id}`, data);
  return res.data;
};

// Abituriyentni o‘chirish
export const deleteApplicant = async (id) => {
  const res = await api.delete(`/applicants/${id}`);
  return res.data;
};
