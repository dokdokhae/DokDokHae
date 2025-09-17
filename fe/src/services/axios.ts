import axios from "axios";

const apiClient = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "http://localhost.808",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});



export default apiClient;