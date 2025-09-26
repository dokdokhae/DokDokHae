import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './speaking.css';
import MicIcon from '../../assets/icons/mic.svg?react';
import CloseIcon from '../../assets/icons/close_small_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react';
import ChatIcon from '../../assets/icons/chat.svg?react';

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
  /** 초기 진입 시 이미 답변이 존재하는 상태를 모킹 */
  mockInitialAnswered?: boolean;
  /** 초기 사용자 답변 텍스트(모킹). 지정 시 사용자 버블 표시 */
  mockInitialTranscript?: string;
  /** 초기 AI 피드백 텍스트(모킹). 지정 시 AI 버블 표시 */
  mockInitialAiFeedback?: string;
}

const INITIAL_PROMPT_EN = 'Please summarize what the article was about!';

function generateId(prefix: string = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

export const Speaking: React.FC<SpeakingProps> = ({
  articleId = 'demo',
  mockInitialAnswered = false,
  mockInitialTranscript,
  mockInitialAiFeedback,
}) => {
  const usedKey = useMemo(() => `speaking_used_${articleId}`, [articleId]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isUsed, setIsUsed] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordSeconds, setRecordSeconds] = useState<number>(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordTimerRef = useRef<number | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const canRecord = !isUsed && !isRecording;

  useEffect(() => {
    // 1회 사용 여부 복원 (모킹)
    const used = localStorage.getItem(usedKey) === '1';
    setIsUsed(used || mockInitialAnswered);

    // 기본 봇 메시지 추가
    const base: Message[] = [
      {
        id: generateId('msg'),
        role: 'bot',
        type: 'text',
        text: INITIAL_PROMPT_EN,
        timestamp: Date.now(),
      },
    ];

    if (used || mockInitialAnswered) {
      if (mockInitialTranscript) {
        base.push({
          id: generateId('msg'),
          role: 'user',
          type: 'text',
          text: mockInitialTranscript,
          timestamp: Date.now(),
        });
      }
      base.push({
        id: generateId('msg'),
        role: 'bot',
        type: 'text',
        text:
          mockInitialAiFeedback ||
          'Thanks for your summary. Here is some brief feedback: Good structure and vocabulary. Consider improving verb tenses for clarity.',
        timestamp: Date.now(),
      });
    }
    setMessages(base);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usedKey, mockInitialAnswered, mockInitialTranscript, mockInitialAiFeedback]);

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
      if (isUsed) return;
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
      recorder.onstop = () => {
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

        // 1회 사용 처리 및 모킹 피드백
        setIsUsed(true);
        localStorage.setItem(usedKey, '1');

        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: generateId('msg'),
              role: 'bot',
              type: 'text',
              text:
                'Great effort describing the article. Tip: tighten your main idea in the first sentence and watch for article usage (a/the).',
              timestamp: Date.now(),
            },
          ]);
        }, 1200);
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
  }, [isUsed, usedKey]);

  const stopRecording = useCallback(() => {
    if (!mediaRecorderRef.current) return;
    if (mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    }
  }, []);

  const togglePanel = () => setIsOpen((v) => !v);

  return (
    <>
      <button
        type="button"
        className="spk-fab"
        aria-label="Open speaking assistant"
        onClick={togglePanel}
      >
        <ChatIcon className="spk-fab__icon" />
      </button>

      {isOpen && (
        <div className="spk-panel" role="dialog" aria-label="Speaking assistant">
          <div className="spk-header">
            <div className="spk-header__title">Speaking</div>
            <button
              type="button"
              className="spk-header__close"
              aria-label="Close"
              onClick={togglePanel}
            >
              <CloseIcon />
            </button>
          </div>

          {isUsed && (
            <div className="spk-banner" role="status">
              This feature was used once already. Recording is disabled.
            </div>
          )}

          <div className="spk-messages">
            {messages.map((m) => (
              <div key={m.id} className={`spk-msg ${m.role === 'user' ? 'spk-msg--user' : 'spk-msg--bot'}`}>
                {m.type === 'text' && <div className="spk-bubble">{m.text}</div>}
                {m.type === 'audio' && (
                  <div className="spk-bubble spk-bubble--audio">
                    <audio src={m.audioUrl} controls preload="metadata" />
                    <div className="spk-bubble__meta">Recorded audio</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="spk-controls">
            {!isRecording && (
              <button
                type="button"
                className="spk-mic-btn"
                aria-label="Start recording"
                onClick={startRecording}
                disabled={!canRecord}
                aria-disabled={!canRecord}
                title={isUsed ? 'Already used once' : 'Record your answer'}
              >
                <MicIcon className="spk-mic-btn__icon" />
                <span className="spk-mic-btn__label">Record</span>
              </button>
            )}

            {isRecording && (
              <div className="spk-recording">
                <div className="spk-recording__dot" aria-hidden />
                <div className="spk-recording__time" aria-live="polite">
                  {recordSeconds}s
                </div>
                <button
                  type="button"
                  className="spk-stop-btn"
                  aria-label="Stop recording"
                  onClick={stopRecording}
                >
                  Stop
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Speaking;


