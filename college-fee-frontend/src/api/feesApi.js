// src/api/feesApi.js
import axios from "axios";

// Axios instance with baseURL
const API = axios.create({
  baseURL: "http://localhost:5000/api/admin",
});

// Attach JWT token to each request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const feesAPI = {
  // 💰 Create a new fee
  createFee: async (feeData) => {
    try {
      const res = await API.post("/fees", feeData);
      return res.data;
    } catch (err) {
      throw err.response?.data || err;
    }
  },

  // ✅ Mark a specific fee as paid
  markFeePaid: async (feeId) => {
    try {
      const res = await API.patch(`/fees/${feeId}/pay`);
      return res.data;
    } catch (err) {
      throw err.response?.data || err;
    }
  },

  // 💸 Release semester fee
  releaseSemesterFee: async (releaseData) => {
    try {
      const res = await API.post("/release-fee", releaseData);
      return res.data;
    } catch (err) {
      throw err.response?.data || err;
    }
  },

  // 📋 Get all fees
  getAllFees: async () => {
    try {
      const res = await API.get("/fees");
      return res.data;
    } catch (err) {
      throw err.response?.data || err;
    }
  },
};
