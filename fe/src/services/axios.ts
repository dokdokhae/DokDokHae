import axios from "axios";

export const apiClient = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "https://j13a104.p.ssafy.io",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient1 = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "https://j13a104.p.ssafy.io",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient2 = axios.create({
  // 8080 || 8081 || 8082
  baseURL: "https://j13a104.p.ssafy.io",
  withCredentials: true,
  timeout: 10000, // 10 second
  headers: {
    "Content-Type": "application/json",
  },
});

// 모든 요청에 accessToken 자동 주입
const clients = [apiClient, apiClient1, apiClient2];
clients.forEach((client) => {
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers = config.headers ?? {};
        (config.headers as Record<string, string>)["Authorization"] = token;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );
});

// ===== 401시 자동 재발급 처리 =====
type RetriableRequestConfig = import('axios').AxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<string> | null = null;
const refreshClient = axios.create({
  baseURL: apiClient.defaults.baseURL as string,
  withCredentials: true,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

async function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const response = await refreshClient.post('/api/biz/v1/auth/reissue');
      const accessToken = response.headers['authorization'] as string | undefined;
      if (!accessToken) {
        throw new Error('No authorization header on reissue response');
      }
      localStorage.setItem('accessToken', accessToken);
      // 기본 헤더 갱신
      (apiClient.defaults.headers.common as Record<string, string>)["Authorization"] = accessToken;
      return accessToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

clients.forEach((client) => {
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const status = error?.response?.status;
      const originalRequest = (error?.config ?? {}) as RetriableRequestConfig;
      if (status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const token = await refreshAccessToken();
          originalRequest.headers = originalRequest.headers ?? {};
          (originalRequest.headers as Record<string, string>)["Authorization"] = token;
          return client.request(originalRequest);
        } catch (e) {
          // refreshToken 만료/실패: accessToken 제거 및 로그인 페이지로 이동
          localStorage.removeItem('accessToken');
          if (typeof window !== 'undefined') {
            if (window.location.pathname !== '/') {
              window.location.replace('/');
            }
          }
          return Promise.reject(e);
        }
      }
      return Promise.reject(error);
    },
  );
});