import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001"
});

// Register property
export const registerProperty = (data) =>
  API.post("/property/register", data);

// Get property
export const getProperty = (id) =>
  API.get(`/property/${id}`);

// Transfer property
export const transferProperty = (data) =>
  API.post("/property/transfer", data);
