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
  userTranslation: string;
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
  articleRead: boolean;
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
  const { data } = await apiClient.get(
    `/api/ai/v1/feed?page=${encodeURIComponent(page)}`
  );
  return data.data;
}

export interface Submission {
  sentenceId: number;
  userTranslation: string;
}

export interface EvaluateRequest {
  submissions: Submission[];
}

export const evaluateArticle = async (articleId: string, body: EvaluateRequest) => {
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/ai/v1/articles/${encodeURIComponent(articleId)}/evaluate`,
    body
  );
  return data.status;
}

export interface AiEventRequest {
  articleId: string;
  eventType: 'READ_COMPLETE';
  timestamp: string;
}

export const postReadCompleteEvent = async (body: AiEventRequest) => {
  const { data } = await apiClient.post<ApiSuccessResponse<void>>(
    `/api/ai/v1/events`,
    body
  );
  return data.status;
};

export interface autosave {
  autosave: Submission[];
}

export const saveTranslation = async (articleId: string, body: autosave) => {
  const { data } = await apiClient.put<ApiSuccessResponse<void>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/autosave`,
    body
  );
  return data.status;
}

export const getAudioWord = async (body: { text: string }) => {
  const { data } = await apiClient.post<ApiSuccessResponse<string>>(
    `/api/ai/v1/tts/word`,
    body,
    {
      responseType: 'blob',
    }
  );

  const blob = new Blob([data.data], { type: 'audio/wav' });

  return blob;
}

export const getAudioSentence = async (body: { text: string }) => {
  const { data } = await apiClient.post<ApiSuccessResponse<string>>(
    `/api/ai/v1/tts/sentence`,
    body,
    {
      responseType: 'blob',
    }
  );

  const blob = new Blob([data.data], { type: 'audio/wav' });
  
  return blob;
}