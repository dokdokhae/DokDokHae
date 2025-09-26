import React, { useState } from 'react';
import './VocabularyCard.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import Swal from 'sweetalert2';
import SpeakerIcon from '../../assets/icons/speaker.svg?react';
import { getAudioWord } from '../../services/api/article';

export interface VocabularyCardProps {
  /** 단어 */
  word: string;
  /** 단어 뜻 (토글로 표시/가림) - deprecated: meanings를 사용 권장 */
  meaning?: string;
  /** 여러 품사/뜻 그룹 */
  meanings?: { pos: string; meanings: string[] }[];
  /** 예문 목록 */
  examples?: { sentence: string; url?: string; translation?: string }[];
  /** 예문 페이지 */
  currentExamplePage?: number;
  /** 예문 총 페이지 */
  totalExamplePages?: number;
  /** 예문 페이지 변경 핸들러 */
  onExamplePrev?: () => void;
  onExampleNext?: () => void;
  /** 추가 동작이 필요하면 넘겨주세요 (옵션) */
  onSpeakerClick?: () => void;
  /** 예문 */
  example?: string; 
  /** 예문 원문 링크 */
  exampleUrl?: string;
  /** 완료 여부 (좌측 바 색상 및 체크박스 스타일 반영) */
  isCompleted?: boolean;
  /** 북마크 여부 */
  isBookmarked?: boolean;
  /** 페이지 정보 (deprecated) */
  currentPage?: number;
  totalPages?: number;
  /** 인터랙션 핸들러들 */
  onToggleComplete?: () => void;
  onToggleBookmark?: () => void;
  onPrev?: () => void; // deprecated: onExamplePrev로 대체
  onNext?: () => void; // deprecated: onExampleNext로 대체
  /** 최초 렌더에서 뜻을 보일지 여부(기본 가림) */
  defaultShowMeaning?: boolean;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({
  word,
  meaning,
  meanings: meaningGroups = [],
  examples = [],
  currentExamplePage = 1,
  totalExamplePages = examples.length || 1,
  onExamplePrev,
  onExampleNext,
  example,
  exampleUrl,
  isCompleted = false,
  isBookmarked = false,
  currentPage = 1,
  totalPages = 5,
  onToggleComplete,
  onToggleBookmark,
  onPrev,
  onNext,
  onSpeakerClick,
  defaultShowMeaning = false,
}) => {
  const [showMeaning, setShowMeaning] = useState(defaultShowMeaning);

  const handleToggleMeaning = () => setShowMeaning((s) => !s);

  const handleBookmarkClick = async () => {
    // 북마크 추가하는 경우는 바로 실행
    if (!isBookmarked) {
      onToggleBookmark?.();
      return;
    }

    // 북마크 제거하는 경우 확인창 표시
    const result = await Swal.fire({
      title: '단어 삭제',
      text: '정말 저장한 단어를 삭제하시겠습니까?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: '예, 삭제하기',
      cancelButtonText: '아니오',
      reverseButtons: true, // 취소 버튼을 왼쪽에 배치
    });

    if (result.isConfirmed) {
      onToggleBookmark?.();
    }
  };

  // 표시할 예문 소스(신규 examples 우선, 없으면 기존 단일 값)
  const activeExample =
    examples.length > 0
      ? examples[Math.min(examples.length, Math.max(1, currentExamplePage)) - 1]
      : { sentence: example || '', url: exampleUrl };

  return (
    <div>
      {/* 실제 카드 (1266px) */}
      <div className={`vc-card ${isCompleted ? 'is-completed' : ''}`}>
        {/* 헤더 줄: 체크박스 / 단어 / 뜻-토글 / 북마크 */}
        <div className="vc-header">
          {/* 커스텀 체크박스 */}
          <button
            type="button"
            className={`vc-checkbox ${isCompleted ? 'is-checked' : ''}`}
            aria-pressed={isCompleted}
            aria-label={isCompleted ? '학습 완료 해제' : '학습 완료 처리'}
            onClick={onToggleComplete}
          >
            <span className="vc-checkbox__box">
              <svg
                className="vc-checkbox__check"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M4 8.5L6.8 11.3L12 5.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {/* 단어 (32px bold, ml 25px) */}
          <div className="vc-word">{word}</div>

          <button
            type="button"
            className="vc-speaker-btn"
            onClick={async () => {
              try {
                const text = (word || '').trim();
                if (!text) return;
                const blob = await getAudioWord({ text });
                const url = URL.createObjectURL(blob);
                const audio = new Audio();
                audio.src = url;
                audio.hidden = true;
                await audio.play();
              } catch (e) {
                alert('오류: ' + (e as any)?.message);
              }
              onSpeakerClick?.();
            }}
            aria-label="듣기"
            title="듣기"
          >
            <SpeakerIcon className="vc-speaker-icon" />
          </button>

          {/* 단어 뜻 토글 (24px bold, mr 25px) */}
          <button
            type="button"
            className={`vc-meaning ${showMeaning ? 'is-open' : ''}`}
            onClick={handleToggleMeaning}
            aria-expanded={showMeaning}
          >
            {showMeaning
              ? meaningGroups.length > 0
                ? <span>
                    {meaningGroups.map((g, gi) => (
                      <span
                        key={gi}
                        style={{ display: 'inline-flex', alignItems: 'center', marginRight: 12 }}
                      >
                        <span
                          className="news-voca__part-of-speech"
                          style={{ marginRight: '8px' }}
                        >
                          <span className="news-voca__pos-label">{g.pos}</span>
                        </span>
                        <span>{g.meanings.join(', ')}</span>
                      </span>
                    ))}
                  </span>
                : meaning || ''
              : '뜻 보기'}
          </button>

          {/* 북마크 (SVG 아이콘, 24x24) */}
          <button
            type="button"
            className={`vc-bookmark ${isBookmarked ? 'is-active' : ''}`}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? '북마크 제거' : '북마크 추가'}
            onClick={handleBookmarkClick}
            title="북마크"
          >
            <BookmarkIcon className="vc-bookmark__icon" />
          </button>
        </div>

        {/* 예문/페이지 줄 (배경 #fff) */}
        <div className="vc-example-row">
          <a
            className="vc-example"
            href={activeExample?.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            title="원문 링크로 이동"
          >
            {activeExample?.sentence ? `"${activeExample.sentence}"` : '예문이 없습니다'}
          </a>

          {/* 페이지네이션 */}
          <div className="vc-pagination" aria-label="페이지 이동">
            <button
              type="button"
              className="vc-page-btn"
              onClick={onExamplePrev || onPrev}
              disabled={(currentExamplePage || currentPage) <= 1}
              aria-label="이전"
              title="이전"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <span className="vc-page-info">
              {(currentExamplePage || currentPage)}/{(totalExamplePages || totalPages)}
            </span>
            <button
              type="button"
              className="vc-page-btn"
              onClick={onExampleNext || onNext}
              disabled={(currentExamplePage || currentPage) >= (totalExamplePages || totalPages)}
              aria-label="다음"
              title="다음"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};