import axios from "axios";

const BASE_URL = import.meta.env.MODE === "development" ? 

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;