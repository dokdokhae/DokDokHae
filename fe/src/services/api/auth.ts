import { apiClient } from "../axios";


export const startSocialLogin = (provider: string) => {
  const existingToken = localStorage.getItem('accessToken');
  if (existingToken) {
    // 이미 로그인된 경우 재로그인 방지
    window.location.replace('/');
    return;
  }
  const frontendRedirectUrl = `${window.location.origin}/social/callback`;
  const authorizationUrl = `${apiClient.defaults.baseURL}/oauth2/authorization/${provider}?redirectUrl=${frontendRedirectUrl}`;
  window.location.href = authorizationUrl;
};


export const reissueToken = async () => {
  try {
    const response = await apiClient.post('/api/biz/v1/auth/reissue');

    const accessToken = response.headers['authorization'];
    if (accessToken) {
      apiClient.defaults.headers.common['Authorization'] = accessToken;
      localStorage.setItem('accessToken', accessToken);
    }
    return response.data;
  } catch (error) {
    console.error("AccessToken 재발급에 실패했습니다.", error);
    throw error;
  }
};

// 소셜 로그인 콜백 처리
export const handleSocialLoginCallback = async () => {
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

export const logout = async () => {
  try {
    const response = await apiClient.post('/api/biz/v1/auth/logout');
    console.log('로그아웃 성공:', response);
    localStorage.removeItem('accessToken');
    // axios 인스턴스의 기본 헤더에서도 토큰 제거
    delete apiClient.defaults.headers.common['Authorization'];
    // 랜딩페이지로 이동 필요함
    window.location.href = '/landing';
  } catch (error) {
    console.error('로그아웃 실패:', error);
    throw error;
  }
};