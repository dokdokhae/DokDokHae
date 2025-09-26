import React from 'react';
import { NewsLayout } from '../features/translate/NewsLayout';
import { TranslationCard } from '../features/translate/TranslationCard';
import type { NewsToken } from '../features/translate/news';
import { buildGrammarAnalysis } from '../features/translate/news';
import { NewsButton } from '../features/translate/NewsButton';
import { Button } from '../components/common/Button';
import { getArticleDetail, likeArticle, unlikeArticle, bookmarkSentence, unbookmarkSentence, type ArticleDetailGetResponse, type TokenDto, postReadCompleteEvent, saveTranslation, getAudioSentence } from '../services/api/article';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export const TranslatePage: React.FC = () => {
  const [selected, setSelected] = React.useState<number | null>(null);
  const [article, setArticle] = React.useState<ArticleDetailGetResponse | null>(null);
  const [isChanged, setIsChanged] = React.useState<boolean>(false);
  // const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [liked, setLiked] = React.useState<boolean>(false);
  const [scraps, setScraps] = React.useState<Set<number>>(new Set());
  const [translations, setTranslations] = React.useState<Record<number, string>>({});
  const [readCompleteSent, setReadCompleteSent] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [playingSentenceId, setPlayingSentenceId] = React.useState<number | null>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const leftRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const rightRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const leftScrollContainerRef = React.useRef<HTMLDivElement | null>(null);

  const setLeftRef = (n: number) => (el: HTMLDivElement | null) => {
    leftRefs.current[n] = el;
  };
  const setRightRef = (n: number) => (el: HTMLDivElement | null) => {
    rightRefs.current[n] = el;
  };

  const scrollToLeft = (n: number) => leftRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const scrollToRight = (n: number) => rightRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const { articleId } = useParams();
  const navigate = useNavigate();
  // const isNavigatingBack = React.useRef(false);

  const mapToken = (t: TokenDto): NewsToken => ({
    text: t.text,
    lemma: t.lemma,
    nerTag: t.nerTag,
    depTag: t.depTag,
    headTokenText: t.headTokenText,
  });

  // rangeOf 함수는 더 이상 필요하지 않음 (buildGrammarAnalysis에서 자동 처리)

  // buildGrammar를 buildGrammarAnalysis로 대체
  // 이제 Universal Dependencies 기반의 상세한 구문 분석 제공

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      if (!articleId) {
        // setLoading(false);
        setIsLoading(false);
        setError('articleId가 필요합니다.');
        return;
      }
      
      try {
        // setLoading(true);
        setIsLoading(true);
        const data = await getArticleDetail(articleId);
        if (!mounted) return;
        // Guard: 이미 읽음이면 리포트 페이지로 리다이렉트
        if (data.articleRead) {
          navigate(`/report/${articleId}`, { replace: true });
          return;
        }
        setArticle(data);
        setLiked(Boolean(data.articleLike));
        // 초기 번역/스크랩 상태 반영
        const initTranslations: Record<number, string> = {};
        const initScraps = new Set<number>();
        data.sentences.forEach((s) => {
          initTranslations[s.sentenceId] = s.userTranslation || '';
          if (s.sentenceLike) initScraps.add(s.sentenceId);
        });
        setTranslations(initTranslations);
        setScraps(initScraps);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? '기사 로드 실패');
      } finally {
        // if (mounted) setLoading(false);
        if (mounted) setIsLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [articleId]);

  // 왼쪽 스크롤 하단 도달 감지하여 이벤트 1회 전송
  React.useEffect(() => {
    const container = leftScrollContainerRef.current;
    if (!container || !article) return;
    const handler = async () => {
      const nearBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 2;
      if (nearBottom && !readCompleteSent) {
        setReadCompleteSent(true);
        try {
          await postReadCompleteEvent({
            articleId: article.id,
            eventType: 'READ_COMPLETE',
            timestamp: new Date().toISOString(),
          });
        } catch (e) {
          console.error('읽기 완료 이벤트 전송 실패', e);
        }
      }
    };
    container.addEventListener('scroll', handler);
    return () => container.removeEventListener('scroll', handler);
   }, [readCompleteSent, article]);

  const handleLike = async () => {
    if (!article) return;
    const id = article.id;
    try {
      setLiked((v) => !v);
      if (!liked) await likeArticle(id);
      else await unlikeArticle(id);
    } catch (e) {
      // 실패 시 롤백
      setLiked((v) => !v);
      console.error('기사 좋아요 토글 실패', e);
    }
  };

  const handleLink = () => {
    if (article?.url) window.open(article.url, '_blank');
  };

  const handleToggleSentenceScrap = async (sentenceId: number) => {
    if (!article) return;
    const id = article.id;
    const next = new Set(scraps);
    const willAdd = !next.has(sentenceId);
    try {
      // 낙관적 업데이트
      if (willAdd) next.add(sentenceId); else next.delete(sentenceId);
      setScraps(next);
      if (willAdd) await bookmarkSentence(id, sentenceId);
      else await unbookmarkSentence(id, sentenceId);
    } catch (e) {
      // 롤백
      const rollback = new Set(scraps);
      setScraps(rollback);
      console.error('문장 스크랩 토글 실패', e);
    }
  };

  const handleTranslationChange = (sentenceNumber: number, text: string) => {
    setTranslations(prev => ({ ...prev, [sentenceNumber]: text }));
    setIsChanged(true);
  };

  const handleSave = async () => {
    setIsChanged(false);
    if (!articleId || !article) return;
    try {
      await saveTranslation(articleId, {
        autosave: article.sentences.map(s => ({
          sentenceId: s.sentenceId,
          userTranslation: translations[s.sentenceId] || ''
        }))
      });
      Swal.fire({
        title: '임시저장 성공',
        text: '작성한 내용이 임시저장되었습니다.',
        icon: 'success',
      });
    } catch (e) {
      console.error('임시저장 실패', e);
      Swal.fire({
        title: '임시저장 실패',
        text: '오류가 발생하여 저장하지 못했습니다.',
        icon: 'error',
      });
    }
  };

  const inValidation = () => {
    return article?.sentences.every(s => translations[s.sentenceId] !== '');
  };

  const handleEvaluate = async () => {
    if (!inValidation()) {
      const result = await Swal.fire({
        title: '채점하기',
        text: '모든 문장이 입력되지 않았습니다. 정말 채점하시겠습니까?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: '확인',
        cancelButtonText: '취소',
        confirmButtonColor: 'var(--color-primary-500)',
        cancelButtonColor: 'var(--color-neutral-dark-500)',
        reverseButtons: true,
      });
      if (result.isConfirmed) {
        if (!articleId || !article) return;
        const submissions = article.sentences.map(s => ({
          sentenceId: s.sentenceId,
          userTranslation: translations[s.sentenceId] || ''
        }));
        navigate(`/evaluation/${articleId}`, { replace: true, state: { submissions } });
      }
    } else {
      if (!articleId || !article) return;
      const submissions = article.sentences.map(s => ({
        sentenceId: s.sentenceId,
        userTranslation: translations[s.sentenceId] || ''
      }));
      navigate(`/evaluation/${articleId}`, { replace: true, state: { submissions } });
    }
  };

  // ===== 페이지 이탈 보호 (뒤로가기/새로고침) =====
  React.useEffect(() => {
    const allowLeaveRef = { current: false } as { current: boolean };

    // 공통 경고 함수
    const showLeaveWarning = async (): Promise<boolean> => {
      return new Promise((resolve) => {
        Swal.fire({
          title: '변경 사항이 있습니다!',
          text: '저장하고 나갈까요?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: '저장하고 나가기',
          cancelButtonText: '그냥 나가기',
          reverseButtons: true,
          allowOutsideClick: false,
          allowEscapeKey: false,
        }).then(async (res) => {
          if (res.isConfirmed) {
            // 저장하고 나가기
            try {
              await handleSave();
              resolve(true); // 저장 후 나가기 허용
            } catch {
              resolve(false); // 저장 실패 시 머무르기
            }
          } else {
            resolve(false); // 그냥 나가기 취소
          }
        });
      });
    };

    // 뒤로가기 가드
    const onPopState = async () => {
      if (!isChanged || allowLeaveRef.current) return;

      // 즉시 되돌려 현재 페이지 유지
      history.pushState(null, '', window.location.href);

      const shouldLeave = await showLeaveWarning();
      if (shouldLeave) {
        allowLeaveRef.current = true;
        window.history.back();
      }
    };

    // 새로고침/탭 닫기 가드
    const beforeUnload = async (e: BeforeUnloadEvent) => {
      if (!isChanged || !articleId || !article || allowLeaveRef.current) return;

      const shouldLeave = await showLeaveWarning();
      if (shouldLeave) {
        allowLeaveRef.current = true;
      } else {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    // 가드용 더미 히스토리 푸시
    history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('beforeunload', beforeUnload);

    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('beforeunload', beforeUnload);
    };
  }, [isChanged, article, articleId, translations, handleSave]);

  // ===== 문장 음성 재생 토글 =====
  const stopCurrentAudio = React.useCallback(() => {
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    } catch (e) {
      // ignore
    } finally {
      audioRef.current = null;
      setPlayingSentenceId(null);
    }
  }, []);

  const handleToggleSentencePlay = React.useCallback(async (text: string, sentenceId?: number) => {
    if (typeof sentenceId !== 'number') return;
    // 같은 문장 재생 중이면 중지
    if (playingSentenceId === sentenceId) {
      stopCurrentAudio();
      return;
    }

    // 다른 재생 중이면 먼저 중지
    if (audioRef.current) {
      stopCurrentAudio();
    }

    try {
      const blob = await getAudioSentence({ text });
      const url = URL.createObjectURL(blob);
      const audio = new Audio();
      audio.src = url;
      audioRef.current = audio;
      setPlayingSentenceId(sentenceId);
      audio.onended = () => {
        audioRef.current = null;
        setPlayingSentenceId(null);
      };
      audio.hidden = true;
      await audio.play();
    } catch (e) {
      console.error('문장 음성 재생 실패', e);
      stopCurrentAudio();
    }
  }, [playingSentenceId, stopCurrentAudio]);

  React.useEffect(() => {
    return () => {
      // 언마운트 시 오디오 정리
      stopCurrentAudio();
    };
  }, [stopCurrentAudio]);


  if (isLoading) {
    return (
      <div>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "300px",
          gap: "24px"
        }}>
          <p style={{ fontSize: "1.2rem", color: "#888" }}>로딩 중입니다...</p>
          <div style={{
            display: "flex",
            gap: "12px",
            height: "32px",
            alignItems: "flex-end"
          }}>
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "var(--color-primary-500)",
                  animation: `bounce 1s infinite`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
            <style>
              {`
              @keyframes bounce {
                0%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-16px); }
              }
            `}
            </style>
          </div>
        </div>
      </div>
    );
  };

  if (error) {
    return <div style={{ padding: '24px', color: 'var(--color-error-900)' }}>{error}</div>;
  }
  if (!article) {
    return <div style={{ padding: '24px' }}>데이터가 없습니다.</div>;
  }

  const totalSentences = article.sentences.length;
  const completedSentences = article.sentences.filter(s => translations[s.sentenceId]?.trim() !== '').length;

  const leftSentences = article.sentences.map((s) => ({
    sentenceNumber: s.sentenceId,
    originalText: s.text,
    paragraphEnd: s.paragraphEnd,
  }));

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 왼쪽 패널 */}
        <div style={{ maxHeight: '90vh', overflowY: 'auto' }} ref={leftScrollContainerRef}>
          <div style={{ padding: '8px' }}>
            <NewsLayout
              title={article.title}
              sentences={leftSentences.slice(1)}
              selected={selected}
              scraps={[...scraps]}
              onSelect={(n) => { scrollToRight(n); }}
              onTitleScrap={() => handleToggleSentenceScrap(article.sentences[0].sentenceId)}
              isTitleScrapped={scraps.has(article.sentences[0].sentenceId)}
              setSentenceRef={setLeftRef}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0', gap: 16 }}>
            <NewsButton type="heart" onClick={handleLike} isActive={liked} />
            <NewsButton type="link" onClick={handleLink} />
          </div>
        </div>

        {/* 오른쪽 패널 */}
        <div style={{ maxHeight: '83vh', overflowY: 'auto', padding: '8px', justifyContent: 'center' }}>
          {article.sentences.map((s) => {
            const tokens: NewsToken[] = (s.tokens ?? []).map(mapToken);
            const grammar = buildGrammarAnalysis(s.text, tokens);
            return (
              <div key={s.sentenceId} ref={setRightRef(s.sentenceId)} style={{ margin: '12px 0px' }}>
                <TranslationCard
                  type={s.sentenceId === 0 ? "title" : "sentence"}
                  articleId={article.id}
                  sentenceNumber={s.sentenceId}
                  originalText={s.text}
                  translatedText={translations[s.sentenceId] || ''}
                  grammarAnalysis={grammar}
                  tokens={tokens}
                  isBookmarked={scraps.has(s.sentenceId)}
                  onToggleBookmark={() => handleToggleSentenceScrap(s.sentenceId)}
                  onTranslationChange={(text) => handleTranslationChange(s.sentenceId, text)}
                  onHintClick={() => {
                    setSelected(s.sentenceId);
                    scrollToLeft(s.sentenceId);
                  }}
                // 문장 재생 제어 전달 (문장일 때만 의미 있음)
                isSentencePlaying={playingSentenceId === s.sentenceId}
                onToggleSentencePlay={handleToggleSentencePlay}
                />
              </div>
            );
          })}
        </div>
      </div>
      {/* 액션 바 */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: 'calc(50% - 32px)', // 오른쪽 섹션에 맞춤
        backgroundColor: 'white',
        borderRadius: '12px',
        // boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        transition: 'transform 0.3s ease-in-out',
      }}>
        <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--color-neutral-dark-700)' }}>
          <span>Progress: </span>
          <span style={{ color: 'var(--color-secondary-900)' }}>{completedSentences}</span>
          <span> / {totalSentences}</span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button
            size="medium"
            third
            label="임시저장"
            style={{ width: '100px', fontSize: '1rem' }}
            onClick={handleSave}
          />
          <Button
            size="medium"
            primary
            style={{ width: '100px', fontSize: '1rem' }}
            label="채점하기"
            onClick={handleEvaluate}
          />
        </div>
      </div>
    </div>
  );
};

export default TranslatePage;
