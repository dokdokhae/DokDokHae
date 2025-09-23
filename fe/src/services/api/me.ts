import { apiClient } from "../axios";
import axios from "axios";

interface ApiSuccessResponse<T> {
  status: string;
  data: T;
}

export interface TestInitStatus {
  testInit: boolean;
}

export interface BookmarkWordGetListResponse {
  words: {
  word: string;
  definitions: {
    pos: string;
    meaning: string[];
  }[];
  wordStatus: string;
  wordLike: boolean;
  examples: {
    articleId: string;
    sentence: string;
    translation: string;
  }[];
  }[];
}

export const getTestInit = async (): Promise<boolean> => {
  const { data } = await apiClient.get<ApiSuccessResponse<TestInitStatus>>('/api/biz/v1/me/test');
  return Boolean(data.data.testInit);
};

export const initTest = async (): Promise<void> => {
  await apiClient.post<ApiSuccessResponse<void>>('/api/biz/v1/me/test');
};

export const getBookMarkWords = async (learnedStatus?: string) => {
  const { data } = await apiClient.get<ApiSuccessResponse<BookmarkWordGetListResponse>>('/api/biz/v1/me/words', {
    params: learnedStatus ? { learnedStatus } : undefined,
  });
  return data.data;
};

export const unbookmarkWord = async (word: string) => {
  const { data } = await apiClient.delete<ApiSuccessResponse<unknown>>(
    `/api/biz/v1/me/word`,
    { data: { word } }
  );
  return data.data as unknown;
};

export const updateBookMarkWords = async (word: string, wordStatus: string) => {
  const { data } = await apiClient.put<ApiSuccessResponse<unknown>>(
    `/api/biz/v1/me/word`,
    { word, wordStatus }
  );
  return data.data as unknown;
};

export const SignUp = async (score: number, categories: string[]) => {
  const response = await axios({
    method: "post",
    url: `http://localhost:8000/api/v1/ai/level-test`,
    withCredentials: true,
    timeout: 10000,
    headers: {
      "Authorization": localStorage.getItem("accessToken"),
      "Content-Type": "application/json",
      "X-User-Id": 1,
    },
    data: {
      score: score,
      categories: categories,
    }
  });
  
  return response;
}