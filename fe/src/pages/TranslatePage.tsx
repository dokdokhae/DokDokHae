import React from 'react';
import { NewsLayout } from '../features/translate/NewsLayout';
import { TranslationCard } from '../features/translate/TranslationCard';
import type { NewsToken } from '../features/translate/news';
import { buildGrammarAnalysis } from '../features/translate/news';
import { NewsButton } from '../features/translate/NewsButton';
import { Button } from '../components/common/Button';
import { getArticleDetail, likeArticle, unlikeArticle, bookmarkSentence, unbookmarkSentence, type ArticleDetailGetResponse, type TokenDto, postReadCompleteEvent } from '../services/api/article';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export const TranslatePage: React.FC = () => {
  const [selected, setSelected] = React.useState<number | null>(null);
  const [article, setArticle] = React.useState<ArticleDetailGetResponse | null>(null);
  // const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [liked, setLiked] = React.useState<boolean>(false);
  const [scraps, setScraps] = React.useState<Set<number>>(new Set());
  const [translations, setTranslations] = React.useState<Record<number, string>>({});
  const [readCompleteSent, setReadCompleteSent] = React.useState<boolean>(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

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
  const isNavigatingBack = React.useRef(false);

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
          // 입력칸은 기본적으로 빈값으로 시작 (API 번역값은 힌트/표시용으로만 사용)
          initTranslations[s.sentenceId] = '';
          if (s.sentenceLike) initScraps.add(s.sentenceId);
        });
        // 제목 번역은 초기값 공란으로 관리 (사용자 입력 대상)
        initTranslations[0] = '';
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

  // 뒤로가기/페이지 이탈 시 경고
  React.useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '변경 사항이 저장되지 않습니다. 정말 나가시겠습니까?';
        return e.returnValue;
      }
    };

    const handlePopState = async () => {
      // 저장되지 않은 변경 사항이 있고, 사용자가 아직 확인하지 않은 경우에만 실행
      if (hasUnsavedChanges && !isNavigatingBack.current && window.history.state?.usr?.isNavigatingBack !== true) {
        // 뒤로가기를 즉시 취소하고 현재 페이지 히스토리를 다시 추가
        window.history.pushState(null, '', window.location.pathname);
        
        const result = await Swal.fire({
          title: '페이지를 떠나시겠습니까?',
          text: '변경 사항이 저장되지 않습니다.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#6c757d',
          confirmButtonText: '네, 떠날게요',
          cancelButtonText: '머무르기',
          reverseButtons: true,
        });

        if (result.isConfirmed) {
          // 사용자가 확인하면, ref를 true로 설정하여 다음 popstate 이벤트를 무시하도록 함
          window.history.pushState({ isNavigatingBack: true }, '', window.location.pathname); // Add state to indicate navigation
          // react-router를 통해 안전하게 뒤로가기 실행
          navigate(-1);
        }
      }
    };

    // 페이지 진입 시 history state 설정 (뒤로가기 감지용)
    window.history.pushState(null, '', window.location.pathname);

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [hasUnsavedChanges, navigate]);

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
    setHasUnsavedChanges(true);
  };

  // const isAllTranslated = React.useMemo(() => {
  //   const sentenceTranslations = (article?.sentences ?? []).map((s) => (translations[s.sentenceId] || '').trim());
  //   return sentenceTranslations.every((t) => t.length > 0);
  // }, [translations, article]);

  // 모든 입력이 1~300자 범위인지 검사하고, 최초로 실패한 문장의 sentenceId를 반환
  const getFirstInvalidSentenceId = (): number | null => {
    if (!article) return null;
    const MAX = 300;
    for (const s of article.sentences) {
      const v = (translations[s.sentenceId] || '');
      const len = v.trim().length;
      if (len === 0 || len > MAX) {
        return s.sentenceId;
      }
    }
    return null;
  };

  // if (loading) {
  //   return <div style={{ padding: '24px' }}>불러오는 중...</div>;
  // }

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

  const firstSentence = article.sentences[0];
  const leftSentences = article.sentences.slice(1).map((s) => ({
    sentenceNumber: s.sentenceId,
    originalText: s.text,
    paragraphEnd: s.paragraphEnd,
  }));

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 왼쪽 패널 */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto' }} ref={leftScrollContainerRef}>
          <div style={{ padding: '8px' }}>
            <NewsLayout
              title={firstSentence?.text || ''}
              sentences={leftSentences}
              selected={selected}
              scraps={[...scraps]}
              onSelect={(n) => {
                setSelected(n);
                if (n === 0 && firstSentence) {
                  scrollToRight(firstSentence.sentenceId);
                } else {
                  scrollToRight(n);
                }
              }}
              onTitleScrap={() => firstSentence && handleToggleSentenceScrap(firstSentence.sentenceId)}
              isTitleScrapped={firstSentence ? scraps.has(firstSentence.sentenceId) : false}
              setSentenceRef={setLeftRef}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0', gap: 16 }}>
            <NewsButton type="heart" onClick={handleLike} isActive={liked} />
            <NewsButton type="link" onClick={handleLink} />
          </div>
        </div>

        {/* 오른쪽 패널 */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto', padding: '8px', justifyContent: 'center' }}>
          {firstSentence && (() => {
            const firstTokens: NewsToken[] = (firstSentence.tokens ?? []).map(mapToken);
            const firstGrammar = buildGrammarAnalysis(firstSentence.text, firstTokens);
            return (
              <TranslationCard
                key={`title-${firstSentence.sentenceId}`}
                type="title"
                articleId={article.id}
                sentenceNumber={firstSentence.sentenceId}
                originalText={firstSentence.text}
                translatedText={translations[firstSentence.sentenceId] || ''}
                grammarAnalysis={firstGrammar}
                tokens={firstTokens}
                isBookmarked={scraps.has(firstSentence.sentenceId)}
                onToggleBookmark={() => handleToggleSentenceScrap(firstSentence.sentenceId)}
                onTranslationChange={(text) => handleTranslationChange(firstSentence.sentenceId, text)}
                onHintClick={() => setSelected(0)}
              />
            );
          })()}
          {article.sentences.slice(1).map((s) => {
            const tokens: NewsToken[] = (s.tokens ?? []).map(mapToken);
            const grammar = buildGrammarAnalysis(s.text, tokens);
            return (
              <div key={s.sentenceId} ref={setRightRef(s.sentenceId)} style={{ margin: '12px 0px' }}>
                <TranslationCard
                  type="sentence"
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
                />
              </div>
            );
          })}
          <div style={{ margin: '12px 0px', display: 'flex', justifyContent: 'center' }} >
            <Button 
              label="채점하기" 
              onClick={async () => {
                const invalidId = getFirstInvalidSentenceId();
                if (invalidId !== null) {
                  scrollToLeft(invalidId);
                  scrollToRight(invalidId);
                  Swal.fire('모든 칸이 입력되어야 합니다.');
                  return;
                }
                try {
                  // 로딩 페이지로 즉시 이동 (평가 호출은 로딩 페이지에서 실행)
                  setHasUnsavedChanges(false);
                  navigate(`/evaluation/${articleId}`, {
                    replace: true,
                    state: {
                      submissions: (article.sentences || []).map((s) => ({
                        sentenceId: s.sentenceId,
                        userTranslation: translations[s.sentenceId] || '',
                      })),
                    },
                  });
                } catch (e) {
                  console.error('채점 페이지 이동 실패', e);
                }
              }} 
              nonactive={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranslatePage;
