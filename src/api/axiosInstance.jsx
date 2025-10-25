import axios from "axios";

const API_URL =
  import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api";

const instance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  // withCredentials: true, // for cookies if your backend uses them
});

// Automatically attach token to headers if available
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (err) => Promise.reject(err)
);

export default instance;
