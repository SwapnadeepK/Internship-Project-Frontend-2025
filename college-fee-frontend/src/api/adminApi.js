// // src/api/adminApi.js
// import axios from "axios";

// const BASE_URL = "http://localhost:5000/api/admin";

// // ✅ Get token from localStorage
// const token = localStorage.getItem("token");

// // ✅ Create a pre-configured axios instance for admin
// const API = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     Authorization: `Bearer ${token}`,
//   },
// });

// // Admin API methods
// export const adminAPI = {
//   // Students
//   getAllStudents: () => API.get("/students"),
//   getStudentByUSN: (usn) => API.get(`/student/${usn}`),

//   // Fees
//   createFee: (feeData) => API.post("/fees", feeData),
//   markFeePaid: (feeId) => API.patch(`/fees/${feeId}/pay`),
//   releaseSemesterFee: (data) => API.post("/release-fee", data),

//   // Academic Programs
//   getAllPrograms: () => API.get("/programs"),
//   createProgram: (programData) => API.post("/programs", programData),
//   updateProgram: (degreeId, programData) =>
//     API.put(`/programs/${degreeId}`, programData),
//   deleteProgram: (degreeId) => API.delete(`/programs/${degreeId}`),
// };

// src/api/adminApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/admin",
});

/* 🔑 Attach token dynamically on every request */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Admin API methods
export const adminAPI = {
  // Students
  getAllStudents: () => API.get("/students"),
  getStudentByUSN: (usn) => API.get(`/student/${usn}`),

  // Fees
  createFee: (feeData) => API.post("/fees", feeData),
  markFeePaid: (feeId) => API.patch(`/fees/${feeId}/pay`),
  releaseSemesterFee: (data) => API.post("/release-fee", data),

  // Academic Programs
  getAllPrograms: () => API.get("/programs"),
  createProgram: (programData) => API.post("/programs", programData),
  updateProgram: (degreeId, programData) =>
    API.put(`/programs/${degreeId}`, programData),
  deleteProgram: (degreeId) => API.delete(`/programs/${degreeId}`),
};
