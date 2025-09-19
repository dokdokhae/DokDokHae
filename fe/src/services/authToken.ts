// Types
export type AccessToken = string;

let inMemoryAccessToken: AccessToken = localStorage.getItem("accessToken") || "";

export const getAccessToken = (): AccessToken => inMemoryAccessToken;

export const setAccessToken = (token: AccessToken): void => {
  inMemoryAccessToken = token;
  if (token) {
    localStorage.setItem("accessToken", token);
  } else {
    localStorage.removeItem("accessToken");
  }
};

export const clearAccessToken = (): void => {
  setAccessToken("");
};


