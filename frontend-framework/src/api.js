import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:3000",
  timeout: 10000,
});
export const money = (value) =>
  value.toLocaleString("vi-VN", { maximumFractionDigits: 20 }) + " ₫";
export const code = (id) => "SP" + String(id).padStart(3, "0");
export const randomImage = () =>
  "https://picsum.photos/seed/" +
  Math.random().toString(36).slice(2) +
  "/900/600";
