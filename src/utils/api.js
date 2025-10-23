const baseURL = "https://flavorflux-backend-u1rw.onrender.com";

const fetchOptions = (method, body = null) => ({
  method,
  credentials: "include",
  headers: { "Content-Type": "application/json" },
  body: body ? JSON.stringify(body) : null,
});

export { baseURL, fetchOptions };
