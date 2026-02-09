// src/utils/auth.js

export const getToken = () => {
  return localStorage.getItem("token");
};

// 🔐 Safe JWT payload decoder
const decodeJWT = (token) => {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;

    // Convert Base64URL → Base64
    const base64 = base64Url
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(base64Url.length + (4 - (base64Url.length % 4)) % 4, "=");

    const jsonPayload = atob(base64);
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("JWT decode failed:", error);
    return null;
  }
};

export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;

  const payload = decodeJWT(token);
  if (!payload) return null;

  return {
    userId: payload.userId || payload.id,
    role: payload.role,
    email: payload.email,
  };
};
