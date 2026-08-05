import axios from "axios";
import { PUBLIC_API_URL } from "$env/static/public";

console.log("API URL:", PUBLIC_API_URL);

const api = axios.create({
  baseURL: PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;