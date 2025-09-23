import { apiClient } from "../axios";

interface ApiSuccessResponse<T> {
  status: string;
  data: T;
}

export interface TestInitStatus {
  testInit: boolean;
}

export const getTestInit = async (): Promise<boolean> => {
  const { data } = await apiClient.get<ApiSuccessResponse<TestInitStatus>>('/api/biz/v1/me/test');
  return Boolean(data.data.testInit);
};

export const initTest = async (): Promise<void> => {
  await apiClient.post<ApiSuccessResponse<void>>('/api/biz/v1/me/test');
};


