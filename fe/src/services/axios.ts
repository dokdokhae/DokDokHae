import axios, { AxiosError } from "axios";
import type { AxiosRequestConfig } from "axios";
import { getAccessToken, setAccessToken, clearAccessToken, type AccessToken } from "./authToken";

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

// 확장된 요청 설정: 재시도 플래그 지원
export interface RetriableRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as Record<string, string>)["Authorization"] = token as AccessToken;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = (error.config ?? {}) as RetriableRequestConfig;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const token = await refreshAccessToken();
        if (token) {
          originalRequest.headers = originalRequest.headers ?? {};
          (originalRequest.headers as Record<string, string>)["Authorization"] = token as AccessToken;
        }
        return apiClient.request(originalRequest);
      } catch (refreshError) {
        console.log("토큰 갱신 실패:", refreshError);
        clearAccessToken();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

let refreshPromise: Promise<AccessToken> | null = null;

const refreshClient = axios.create({
  baseURL: (apiClient.defaults.baseURL as string) || "",
  withCredentials: true,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

async function refreshAccessToken(): Promise<AccessToken> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const response = await refreshClient.post("/api/biz/v1/auth/reissue");
      const accessToken = response.headers["authorization"] as AccessToken | undefined;
      if (!accessToken) {
        throw new Error("No authorization header on reissue response");
      }
      setAccessToken(accessToken);
      (apiClient.defaults.headers.common as Record<string, string>)["Authorization"] = accessToken as AccessToken;
      return accessToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}