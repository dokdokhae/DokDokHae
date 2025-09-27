import { apiClient } from "../axios";

// Inline types
export interface ApiSuccessResponse<T> {
  status: 'SUCCESS' | string;
  data: T;
}

export const bookmarkWord = async (articleId: string, word: string, sentenceId: number, meaning: string, pos: string) => {
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/word`,
    { sentenceId, word, meaning, pos }
  );
  return data.status;
};

export const getWordInterpret = async (articleId: string, sentenceId: number, word: string) => {
  const { data } = await apiClient.get<ApiSuccessResponse<{ bookmark: boolean }>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/sentences/${sentenceId}/bookmark`,
    { params: { word } }
  );
  return Boolean(data.data.bookmark);
}

export const unbookmarkWord = async (articleId: string, sentenceId: number, word: string) => {
  const { data } = await apiClient.delete<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/sentences/${sentenceId}/bookmark`,
    { data: { word } }
  );
  return data.status;
}

export interface WordInterpretResponse {
  word: string;
  meaning: string;
  pos: string;
}

export const searchWords = async (word: string, sentence: string) => {
  const { data } = await apiClient.get<ApiSuccessResponse<WordInterpretResponse>>(
    `/api/biz/v1/word`,
    { params: { word, sentence } }
  );
  return data.data;
}