import { apiClient } from "../axios";

// Inline types
export interface ApiSuccessResponse<T> {
  status: 'SUCCESS' | string;
  data: T;
}

// 레포트 상세 조회 (경로): /api/biz/v1/articles/{articleId}/read

export interface ReportSentence {
  sentenceId: number;
  sentence: string;
  userTranslation: string;
  modelTranslation: string;
  isCorrect: boolean;
  sentenceLike: boolean;
  aiFeedback: string;
}

export interface ReportDetailResponse {
  score: number;
  sentences: ReportSentence[];
}

export const getReportDetail = async (articleId: string) => {
  const { data } = await apiClient.get<ApiSuccessResponse<ReportDetailResponse>>(
    `/api/biz/v1/articles/${encodeURIComponent(articleId)}/report`
  );
  return data.data;
};

export interface SpeakingResult {
  transcription: string;
  feedback: string;
}

// 스피킹 업로드: webm(base64) 문자열을 JSON 바디로 전송
export const speakingReport = async (articleId: string | number, audioBase64: string) => {
  const { data } = await apiClient.post<ApiSuccessResponse<SpeakingResult>>(
    `/api/ai/v1/articles/${encodeURIComponent(String(articleId))}/speaking`,
    { audio_file: audioBase64 }
  );
  return data.data;
};
