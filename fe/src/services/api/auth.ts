import { apiClient } from "../axios";
import { setAccessToken, clearAccessToken, type AccessToken } from "../authToken";

// Types
export type SocialProvider = "kakao" | "naver" | "google";


export const startSocialLogin = (provider: SocialProvider): void => {
  const frontendRedirectUrl = `${window.location.origin}/social/callback`;
  const authorizationUrl = `${apiClient.defaults.baseURL}/oauth2/authorization/${provider}?redirectUrl=${frontendRedirectUrl}`;
  window.location.href = authorizationUrl;
};


export const reissueToken = async (): Promise<AccessToken> => {
  try {
    const response = await apiClient.post('/api/biz/v1/auth/reissue');

    const accessToken = response.headers['authorization'] as AccessToken | undefined;
    if (accessToken) {
      apiClient.defaults.headers.common['Authorization'] = accessToken as AccessToken;
      setAccessToken(accessToken);
    }
    if (!accessToken) {
      throw new Error('No authorization header');
    }
    return accessToken as AccessToken;
  } catch (error) {
    console.error("AccessToken 재발급에 실패했습니다.", error);
    clearAccessToken();
    window.location.href = "/login";
    throw error;
  }
};

// 소셜 로그인 콜백 처리
export const handleSocialLoginCallback = async (): Promise<AccessToken> => {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    
    if (error) {
      throw new Error(`${error}`);
    }

    const result = await reissueToken();
    console.log('소셜 로그인 성공:', result);
    return result;
  } catch (error) {
    console.error('소셜 로그인 콜백 처리 실패:', error);
    throw error;
  }
};
