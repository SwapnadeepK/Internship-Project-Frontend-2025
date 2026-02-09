import API from "./authApi";

export const getStudentProfile = (config = {}) =>
  API.get("/student/profile", config);

export const getStudentFees = (config = {}) =>
  API.get("/student/fees/summary", config);

export const getStudentPayments = (config = {}) =>
  API.get("/student/payments/history", config);

// ✅ DO NOT set Content-Type manually
export const updateStudentProfile = (formData) =>
  API.put("/student/profile", formData);


