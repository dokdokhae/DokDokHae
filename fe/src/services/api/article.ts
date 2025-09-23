import axios from "axios";
import { apiClient } from "../axios";

// Inline types
export interface TokenDto {
  text: string;
  lemma: string;
  nerTag: string;
  depTag: string;
  headTokenText: string;
}

export interface SentenceDto {
  sentenceId: number;
  text: string;
  translation: string;
  paragraphEnd: boolean;
  sentenceLike: boolean;
  tokens: TokenDto[];
}

export interface ArticleDetailGetResponse {
  id: string;
  newsId: string;
  title: string;
  url: string;
  publishedAt: string;
  category: string;
  status: string;
  rawContent: string;
  thumbnail: string;
  articleLike: boolean;
  sentences: SentenceDto[];
}

export interface ApiSuccessResponse<T> {
  status: 'SUCCESS' | string;
  data: T;
}

// GET /api/biz/v1/articles/{articleId}
export const getArticleDetail = async (articleId: string) => {
  const { data } = await apiClient.get<ApiSuccessResponse<ArticleDetailGetResponse>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}`
  );
  return data.data;
};

// POST /api/biz/v1/articles/{articleId}/like
export const likeArticle = async (articleId: string) => {
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/like`
  );
  return data.status;
};

// DELETE /api/biz/v1/articles/{articleId}/like
export const unlikeArticle = async (articleId: string) => {
  const { data } = await apiClient.delete<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/like`
  );
  return data.status;
};

// POST /api/biz/v1/articles/{articleId}/sentences/{sentenceId}
export const bookmarkSentence = async (articleId: string, sentenceId: number) => {
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/sentences/${encodeURIComponent(
      String(sentenceId)
    )}`
  );
  return data.status;
};

// DELETE /api/biz/v1/articles/{articleId}/sentences/{sentenceId}
export const unbookmarkSentence = async (articleId: string, sentenceId: number) => {
  const { data } = await apiClient.delete<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/sentences/${encodeURIComponent(
      String(sentenceId)
    )}`
  );
  return data.status;
};


// GET /api/biz/v1/articles/search?keyword={검색어}
export const getSearchResult = async (keyword: string) => {
  const { data } = await apiClient.get(
    `/api/biz/v1/articles/search?keyword=${encodeURIComponent(keyword)}`
  );
  return data.data;
};


// GET /api/ai/v1/feed?page={page}
export const getRecommendFeed = async (page: number) => {
  const response = await axios({
    method: "get",
    url: `http://localhost:8000/api/ai/v1/feed?page=${page}`,
    withCredentials: true,
    headers: {
      "Authorization": localStorage.getItem("accessToken"),
      "Content-Type": "application/json",
      "X-User-Id": 1
    }
  });
  
  return response;
}

export interface Submission {
  sentenceId: number;
  userTranslation: string;
}

export interface EvaluateRequest {
  submissions: Submission[];
}

export const evaluateArticle = async (articleId: string, body: EvaluateRequest) => {
  const response = await axios({
    method: "post",
    url: `http://localhost:8000/api/ai/v1/articles/${articleId}/evaluate`,
    withCredentials: true,

    headers: {
      "Authorization": localStorage.getItem("accessToken"),
      "Content-Type": "application/json",
      "X-User-Id": 1,
    },
    data: body
  });
  
  return response;
}

export interface AiEventRequest {
  articleId: string;
  type: 'READ_COMPLETE';
  timestamp: string;
}

export const postReadCompleteEvent = async (articleId: string) => {
  const body: AiEventRequest = {
    articleId,
    type: 'READ_COMPLETE',
    timestamp: new Date().toISOString(),
  };
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/v1/ai/events`,
    body
  );
  return data.status;
};