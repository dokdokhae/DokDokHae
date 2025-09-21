import { apiClient } from "../axios";

// Inline types
export interface ApiSuccessResponse<T> {
  status: 'SUCCESS' | string;
  data: T;
}

export interface BookmarkWordResponse {
  wordLikeId: number;
}

// 백엔드 스펙 미확정: 기사 단어 즐겨찾기/취소는 보통 기사 문맥과 단어가 필요
// 추정 엔드포인트: /api/biz/v1/articles/{articleId}/word?text=... or body { word }
// 아래는 쿼리 파라미터 기반으로 구현

export const bookmarkWord = async (articleId: string, word: string, sentenceId: number) => {
  const { data } = await apiClient.post<ApiSuccessResponse<BookmarkWordResponse>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/word`,
    { word, sentenceId }
  );
  return data.data.wordLikeId;
};

export const unbookmarkWord = async (articleId: string, word: string) => {
  const { data } = await apiClient.delete<ApiSuccessResponse<unknown>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/word`,
    { data: { word } }
  );
  return data.data as unknown;
};


