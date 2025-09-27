import React from 'react';
import { NewsLayout } from '../features/translate/NewsLayout';
import { ReportCard } from '../features/report/ReportCard';
import { NewsButton } from '../features/translate/NewsButton';
import { useParams, useNavigate } from 'react-router-dom';
import { getArticleDetail, likeArticle, unlikeArticle, bookmarkSentence, unbookmarkSentence, type ArticleDetailGetResponse } from '../services/api/article';
import { getReportDetail, type ReportDetailResponse } from '../services/api/report';
import { Speaking } from '../features/report/Speaking';


export const ReportPage: React.FC = () => {
  const [selected, setSelected] = React.useState<number | null>(null);
  const leftRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const rightRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const [liked, setLiked] = React.useState<boolean>(false);
  const [scraps, setScraps] = React.useState<Set<number>>(new Set());

  const [article, setArticle] = React.useState<ArticleDetailGetResponse | null>(null);
  const [report, setReport] = React.useState<ReportDetailResponse | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  const { articleId } = useParams();
  const navigate = useNavigate();

  const setLeftRef = (n: number) => (el: HTMLDivElement | null) => { leftRefs.current[n] = el; };
  const setRightRef = (n: number) => (el: HTMLDivElement | null) => { rightRefs.current[n] = el; };
  const scrollToRight = (n: number) => rightRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      if (!articleId) {
        setLoading(false);
        setError('articleId가 필요합니다.');
        return;
      }
      try {
        setLoading(true);
        const articleData = await getArticleDetail(articleId);
        if (!mounted) return;
        // Guard: 아직 읽지 않았으면 번역 페이지로 리다이렉트
        if (!articleData.articleRead) {
          navigate(`/translate/${articleId}`, { replace: true });
          return;
        }
        const reportData = await getReportDetail(articleId);
        if (!mounted) return;
        setArticle(articleData);
        setReport(reportData);
        setLiked(Boolean(articleData.articleLike));
        // 스크랩 초기화
        const scrapSet = new Set<number>();
        articleData.sentences.forEach((s) => { if (s.sentenceLike) scrapSet.add(s.sentenceId); });
        setScraps(scrapSet);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? '리포트 로드 실패');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [articleId]);

  const handleLike = async () => {
    if (!article) return;
    try {
      setLiked((v) => !v);
      if (!liked) await likeArticle(article.id);
      else await unlikeArticle(article.id);
    } catch (e) {
      setLiked((v) => !v);
      console.error('기사 좋아요 토글 실패', e);
    }
  };

  const handleToggleSentenceScrap = async (sentenceId: number) => {
    if (!article) return;
    const next = new Set(scraps);
    const willAdd = !next.has(sentenceId);
    try {
      if (willAdd) next.add(sentenceId); else next.delete(sentenceId);
      setScraps(next);
      if (willAdd) await bookmarkSentence(article.id, sentenceId);
      else await unbookmarkSentence(article.id, sentenceId);
    } catch (e) {
      // 롤백
      const rollback = new Set(scraps);
      setScraps(rollback);
      console.error('문장 스크랩 토글 실패', e);
    }
  };

  const handleLink = () => {
    if (article?.url) window.open(article.url, '_blank');
  };

  // if (loading) return <div style={{ padding: '24px' }}>불러오는 중...</div>;
    if (loading) {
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


  if (error) return <div style={{ padding: '24px', color: 'var(--color-error-900)' }}>{error}</div>;
  if (!article || !report) return <div style={{ padding: '24px' }}>데이터가 없습니다.</div>;

  const firstSentence = article.sentences[0];
  const leftSentences = article.sentences.slice(1).map((s) => ({
    sentenceNumber: s.sentenceId,
    originalText: s.text,
    paragraphEnd: s.paragraphEnd,
  }));

  // 오답 문장 번호 (좌측 강조용)
  const wrongSentenceNumbers = report.sentences.filter(s => !s.isCorrect).map(s => s.sentenceId);

  const isTitleScrapped = firstSentence ? scraps.has(firstSentence.sentenceId) : false;
  const isTitleWrong = firstSentence ? wrongSentenceNumbers.includes(firstSentence.sentenceId) : false;

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 왼쪽: 기사 (틀린 문장 빨간색) */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto' }}>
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
              isTitleScrapped={isTitleScrapped}
              onTitleScrap={() => firstSentence && handleToggleSentenceScrap(firstSentence.sentenceId)}
              setSentenceRef={setLeftRef}
            wrongSentenceNumbers={wrongSentenceNumbers}
            isTitleWrong={isTitleWrong}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0', gap: 16 }}>
            <NewsButton type="heart" onClick={handleLike} isActive={liked} />
            <NewsButton type="link" onClick={handleLink} />
          </div>
        </div>

        {/* 오른쪽: ReportCard */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto', padding: '8px' }}>
          {/* 점수 표시 */}
          <div className="h3" style={{ margin: '0 0 8px 4px' }}>
            채점 결과 ({report.score}점)
          </div>
          {report.sentences.map((e) => (
            <div key={e.sentenceId} ref={setRightRef(e.sentenceId)} style={{ margin: '12px 0px' }}>
              <ReportCard
                sentenceNumber={e.sentenceId}
                description={e.sentence}
                userAnswer={e.userTranslation}
                correctAnswer={e.modelTranslation}
                isCorrect={e.isCorrect}
                isBookmarked={scraps.has(e.sentenceId)}
                onToggleBookmark={() => handleToggleSentenceScrap(e.sentenceId)}
                aiFeedback={e.aiFeedback}
              />
            </div>
          ))}
        </div>
        <Speaking articleId={articleId} />
      </div>
    </div>
  );
};

export default ReportPage;


