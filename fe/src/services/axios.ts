import axios from "axios";

export const apiClient = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "http://localhost:8080",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient1 = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "http://localhost:8081",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient2 = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "http://localhost:8082",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});