import React, { useCallback, useEffect, useRef, useState } from 'react';
import './speaking.css';
import MicIcon from '../../assets/icons/mic.svg?react';
import CloseIcon from '../../assets/icons/close_small_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react';
import ChatIcon from '../../assets/icons/chat.svg?react';
import { speakingReport } from '../../services/api/report';
import { useParams } from 'react-router-dom';

type ChatRole = 'bot' | 'user';
type MessageType = 'text' | 'audio';

interface Message {
  id: string;
  role: ChatRole;
  type: MessageType;
  text?: string;
  audioUrl?: string;
  timestamp: number;
}

export interface SpeakingProps {
  /** 기사/리포트 식별자 (1회 제한 저장 키에 사용) */
  articleId?: string | number;
  /** 스토리북 전용: 초기 패널 오픈 여부 */
  initialOpen?: boolean;
  /** 스토리북 전용: 녹음 후 상태를 목 데이터로 표시 */
  mockAfter?: {
    transcription?: string;
    feedback?: string;
    audioUrl?: string;
  };
}

const INITIAL_PROMPT_EN = '기사의 내용을 영어로 말해보세요!';

function generateId(prefix: string = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

export const Speaking: React.FC<SpeakingProps> = ({
  articleId,
  initialOpen,
  mockAfter,
}) => {
  const params = useParams();
  const resolvedArticleId = String(articleId ?? params.articleId ?? '');
  const [isOpen, setIsOpen] = useState<boolean>(Boolean(initialOpen));
  const [messages, setMessages] = useState<Message[]>([]);

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [hasRecorded, setHasRecorded] = useState<boolean>(false);
  const [recordSeconds, setRecordSeconds] = useState<number>(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordTimerRef = useRef<number | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const canRecord = !isRecording && !isUploading && !hasRecorded;

  useEffect(() => {
    if (mockAfter && (mockAfter.transcription || mockAfter.feedback)) {
      const prepared: Message[] = [
        {
          id: generateId('msg'),
          role: 'bot',
          type: 'text',
          text: INITIAL_PROMPT_EN,
          timestamp: Date.now(),
        },
      ];
      if (mockAfter.audioUrl) {
        prepared.push({
          id: generateId('msg'),
          role: 'user',
          type: 'audio',
          audioUrl: mockAfter.audioUrl,
          timestamp: Date.now(),
        });
      }
      if (mockAfter.transcription) {
        prepared.push({
          id: generateId('msg'),
          role: 'user',
          type: 'text',
          text: mockAfter.transcription,
          timestamp: Date.now(),
        });
      }
      if (mockAfter.feedback) {
        prepared.push({
          id: generateId('msg'),
          role: 'bot',
          type: 'text',
          text: `피드백: ${mockAfter.feedback}`,
          timestamp: Date.now(),
        });
      }
      setMessages(prepared);
      setHasRecorded(true);
      return;
    }

    // 기본 봇 메시지 추가
    setMessages([
      {
        id: generateId('msg'),
        role: 'bot',
        type: 'text',
        text: INITIAL_PROMPT_EN,
        timestamp: Date.now(),
      },
    ]);
  }, [mockAfter]);

  useEffect(() => {
    return () => {
      if (recordTimerRef.current) window.clearInterval(recordTimerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const startTimer = () => {
    if (recordTimerRef.current) window.clearInterval(recordTimerRef.current);
    setRecordSeconds(0);
    recordTimerRef.current = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
  };

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      recorder.onstart = () => {
        setIsRecording(true);
        startTimer();
      };
      recorder.onstop = async () => {
        stopTimer();
        setIsRecording(false);
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);

        setMessages((prev) => [
          ...prev,
          {
            id: generateId('msg'),
            role: 'user',
            type: 'audio',
            audioUrl: url,
            timestamp: Date.now(),
          },
        ]);

        setHasRecorded(true);

        try {
          setIsUploading(true);
          const analyzingId = generateId('msg');
          // 분석 중 안내 메시지 표시
          setMessages((prev) => [
            ...prev,
            {
              id: analyzingId,
              role: 'bot',
              type: 'text',
              text: '음성 파일을 분석 중입니다.',
              timestamp: Date.now(),
            },
          ]);
          const base64 = await blobToBase64(blob);
          const result = await speakingReport(resolvedArticleId, base64);
          setMessages((prev) => {
            const next = prev.filter((m) => m.id !== analyzingId);
            const transcription = (result.transcription || '').trim();
            if (transcription) {
              next.push({
                id: generateId('msg'),
                role: 'user',
                type: 'text',
                text: transcription,
                timestamp: Date.now(),
              });
            }
            next.push({
              id: generateId('msg'),
              role: 'bot',
              type: 'text',
              text: `피드백: ${result.feedback}`,
              timestamp: Date.now(),
            });
            return next;
          });
        } catch (e) {
          // 분석 중 메시지 제거 후 오류 메시지 표시
          setMessages((prev) => {
            const filtered = prev.filter((m) => m.text !== '음성 파일을 분석 중입니다.');
            return [
              ...filtered,
              {
                id: generateId('msg'),
                role: 'bot',
                type: 'text',
                text: '업로드 또는 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
                timestamp: Date.now(),
              },
            ];
          });
        } finally {
          setIsUploading(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
    } catch (err) {
      // 권한 거부 또는 브라우저 미지원 시, 텍스트 메시지로 대체
      setMessages((prev) => [
        ...prev,
        {
          id: generateId('msg'),
          role: 'bot',
          type: 'text',
          text: 'Microphone is unavailable. Please allow mic permission or try another browser.',
          timestamp: Date.now(),
        },
      ]);
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (!mediaRecorderRef.current) return;
    if (mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    }
  }, []);

  const togglePanel = () => setIsOpen((v) => !v);

  const resetSession = () => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    }
    setIsRecording(false);
    setIsUploading(false);
    setHasRecorded(false);
    setRecordSeconds(0);
    audioChunksRef.current = [];
    setMessages([
      {
        id: generateId('msg'),
        role: 'bot',
        type: 'text',
        text: INITIAL_PROMPT_EN,
        timestamp: Date.now(),
      },
    ]);
  };

  async function blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // data:audio/webm;base64,XXXX 형태에서 콤마 이후만 추출
        const commaIndex = result.indexOf(',');
        resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  return (
    <>
      <button
        type="button"
        className="spk-fab"
        aria-label="말하기 도우미 열기"
        onClick={togglePanel}
      >
        <ChatIcon className="spk-fab__icon" />
      </button>

      {isOpen && (
        <div className="spk-panel" role="dialog" aria-label="말하기 도우미">
          <div className="spk-header">
            <div className="spk-header__title">말하기</div>
            <button
              type="button"
              className="spk-header__close"
              aria-label="닫기"
              onClick={togglePanel}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="spk-messages">
            {messages.map((m) => (
              <div key={m.id} className={`spk-msg ${m.role === 'user' ? 'spk-msg--user' : 'spk-msg--bot'}`}>
                {m.type === 'text' && <div className="spk-bubble">{m.text}</div>}
                {m.type === 'audio' && (
                  <div className="spk-bubble spk-bubble--audio">
                    <audio src={m.audioUrl} controls preload="metadata" />
                    <div className="spk-bubble__meta">녹음된 음성</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="spk-controls">
            {!isRecording && !hasRecorded && (
              <button
                type="button"
                className="spk-mic-btn"
                aria-label="녹음 시작"
                onClick={startRecording}
                disabled={!canRecord}
                aria-disabled={!canRecord}
                title={'답변을 녹음하세요'}
              >
                <MicIcon className="spk-mic-btn__icon" />
                <span className="spk-mic-btn__label">{isUploading ? '업로드 중...' : '녹음'}</span>
              </button>
            )}

            {isRecording && (
              <div className="spk-recording">
                <div className="spk-recording__dot" aria-hidden />
                <div className="spk-recording__time" aria-live="polite">
                  {recordSeconds}초
                </div>
                <button
                  type="button"
                  className="spk-stop-btn"
                  aria-label="녹음 중지"
                  onClick={stopRecording}
                >
                  정지
                </button>
              </div>
            )}

            {!isRecording && hasRecorded && (
              <button
                type="button"
                className="spk-stop-btn"
                aria-label="다시하기"
                onClick={resetSession}
                disabled={isUploading}
                aria-disabled={isUploading}
                title={'새로 다시 시도하기'}
              >
                다시하기
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Speaking;


