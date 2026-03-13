import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000"
});

export const getInventory = () => API.get("/inventory");

export const getAlerts = () => API.get("/check_and_alert");

export const getRestock = () => API.get("/restock");

export default API;