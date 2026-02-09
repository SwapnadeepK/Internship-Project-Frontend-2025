export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const base64 = token.split(".")[1];
    if (!base64) return true;

    const payload = JSON.parse(atob(base64));
    const currentTime = Date.now() / 1000;

    return payload.exp < currentTime;
  } catch {
    return true;
  }
};
