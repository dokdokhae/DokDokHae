import React from 'react';
import { Button } from '../components/common/Button';
import LoginModal from '../features/login/LoginModal';
import { ArticleCard } from '../components/common/ArticleCard';
import { XLCard } from '../features/recommend/XLCard';
import { NewsLayout } from '../features/translate/NewsLayout';
import { TranslationCard } from '../features/translate/TranslationCard';
import { ReportCard } from '../features/report/ReportCard';
import { NewsButton } from '../features/translate/NewsButton';
import { mockReport } from '../features/report/mockReport';
import type { GrammarAnalysisForCard } from '../features/translate/news';

// 스크롤 애니메이션 훅
const useScrollAnimation = () => {
  React.useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // 애니메이션 대상 요소들 관찰
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

// 미리보기용 목 데이터
const mockArticles = [
  {
    articleId: 101,
    title: "AI is transforming education worldwide",
    description: "",
    category: "Science & Technology" as const,
    publishedAt: "2025-08-01",
    url: "",
    urlToImage: "https://picsum.photos/400?random=1",
    exp: 42,
    articleLike: false,
    articleRead: false,
  },
  {
    articleId: 102,
    title: "Global climate summit reaches historic agreement",
    description: "",
    category: "News & Politics" as const,
    publishedAt: "2025-08-02",
    url: "",
    urlToImage: "https://picsum.photos/400?random=2",
    exp: 35,
    articleLike: true,
    articleRead: true,
  }
];

// 랜딩페이지용 데모 번역 데이터
const demoTitleCard = {
  originalText: "Breaking: New technology revolutionizes remote learning",
  grammarAnalysis: [
    {
      type: 'subject' as const,
      start: 20,
      end: 30,
      label: '주어',
      badge: 'below' as const,
    },
    {
      type: 'verb' as const,
      start: 31,
      end: 45,
      label: '서술어',
      badge: 'below' as const,
    }
  ] as GrammarAnalysisForCard[],
};

const demoSentenceCards = [
  {
    sentenceNumber: 1,
    originalText: "Schools worldwide are adopting innovative digital tools.",
    translatedText: "전 세계 학교들이 혁신적인 디지털 도구를 도입하고 있습니다.",
    grammarAnalysis: [
      {
        type: 'subject' as const,
        start: 0,
        end: 7,
        label: '주어',
        badge: 'below' as const,
      },
      {
        type: 'verb' as const,
        start: 18,
        end: 26,
        label: '서술어',
        badge: 'below' as const,
      }
    ] as GrammarAnalysisForCard[],
  },
  {
    sentenceNumber: 2,
    originalText: "Students can now learn more effectively from home.",
    translatedText: "학생들은 이제 집에서 더 효과적으로 학습할 수 있습니다.",
    grammarAnalysis: [
      {
        type: 'subject' as const,
        start: 0,
        end: 8,
        label: '주어',
        badge: 'below' as const,
      },
      {
        type: 'verb' as const,
        start: 17,
        end: 22,
        label: '서술어',
        badge: 'below' as const,
      }
    ] as GrammarAnalysisForCard[],
  },
  {
    sentenceNumber: 3,
    originalText: "This represents a major shift in educational methods.",
    translatedText: "이는 교육 방법의 주요한 변화를 나타냅니다.",
    grammarAnalysis: [] as GrammarAnalysisForCard[],
  }
];

const LandingPage: React.FC = () => {
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);
  
  useScrollAnimation();

  // 랜딩에서는 API 호출이 없도록 mock article id 사용
  const demoArticleId = 'landing-demo-article';

  return (
    <div style={{ 
      height: '100vh',
      overflowY: 'scroll',
      scrollSnapType: 'y mandatory'
    }}>
      <style>{`
        /* 스크롤 스냅 및 애니메이션 */
        .fullpage-section {
          min-height: 100vh;
          scroll-snap-align: start;
          display: flex;
          flex-direction: column;
        }
        
        .hero-section {
          height: 100vh;
        }
        
        .demo-section {
          min-height: 100vh;
          padding: 60px 24px;
        }
        
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        
        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .stagger-1 { transition-delay: 0.1s; }
        .stagger-2 { transition-delay: 0.2s; }
        .stagger-3 { transition-delay: 0.3s; }
        
        .fade-up {
          animation: fadeUp 0.8s ease-out forwards;
        }
        
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* 스크롤 인디케이터 */
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          color: white;
          opacity: 0.7;
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }
      `}</style>
      {/* Hero 섹션 - 풀스크린 */}
      <section className="fullpage-section hero-section" style={{ 
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        padding: '0 24px'
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>
            <img src="/favicon.png" alt="독독해 로고" style={{ width: 80, height: 80, marginRight: 20 }} />
            <h1 style={{ fontSize: '4rem', fontWeight: 'bold', margin: '0', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              독독해
            </h1>
          </div>
          <p className="fade-up stagger-1" style={{ fontSize: '2rem', margin: '0 0 48px', opacity: 0.9, lineHeight: 1.4 }}>
            뉴스로 영어를 빠르게 익히는 최고의 방법
          </p>
          <div className="fade-up stagger-2" style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button size="large" label="로그인하러 가기" onClick={() => setIsLoginOpen(true)} />
          </div>
        </div>
        
        {/* 스크롤 인디케이터 */}
        <div className="scroll-indicator">
          <div style={{ fontSize: '14px', marginBottom: 8, color: 'var(--color-neutral-dark-300)' }}>아래로 스크롤</div>
          <div style={{ fontSize: '24px', color: 'var(--color-neutral-dark-300)' }}>↓</div>
        </div>
        
        <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </section>

      

        {/* 추천 피드 미리보기 - 풀스크린 */}
         <section className="fullpage-section demo-section" style={{ background: 'var(--color-neutral-light-200)', justifyContent: 'flex-start' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
            <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: 40 }}>
              <h2 style={{ fontSize: '2.5rem', margin: '0 0 16px', color: 'var(--color-neutral-dark-900)', fontWeight: 'bold' }}>맞춤형 뉴스 추천</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--color-neutral-dark-600)', margin: '0 0 32px' }}>
                관심사와 실력에 맞는 뉴스를 AI가 추천해드려요
              </p>
            </div>
            
             <div className="animate-on-scroll stagger-1" style={{ 
               border: '2px solid var(--color-primary-300)', 
               borderRadius: 12,
               padding: 24,
               background: 'white',
               boxShadow: '0 8px 32px rgba(251, 201, 38, 0.15)',
               maxHeight: '60vh',
               overflow: 'auto',
               transition: 'all 0.3s ease'
             }}>
               <h3 style={{ margin: '0 0 24px', color: 'var(--color-neutral-dark-900)', fontWeight: '600' }}>사용자 님이 좋아하실 만한 기사예요</h3>
              
              {/* XL 카드 */}
              <div style={{ marginBottom: 32 }}>
                <XLCard {...mockArticles[0]} isClickable={false} />
              </div>
              
               <hr style={{ border: 'none', borderTop: '1px solid var(--color-primary-200)', margin: '24px 0' }} />
              
              {/* 일반 카드들 */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: 20 
              }}>
                {mockArticles.map((article) => (
                  <ArticleCard key={article.articleId} {...article} isClickable={false} />
                ))}
              </div>
            </div>
          </div>
        </section>

        
          {/* 번역하기 미리보기 - 풀스크린 */}
          <section className="fullpage-section demo-section" style={{ background: 'white', justifyContent: 'flex-start' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
              <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: 40 }}>
                <h2 style={{ fontSize: '2.5rem', margin: '0 0 16px', color: 'var(--color-neutral-dark-900)', fontWeight: 'bold' }}>뉴스 번역하기</h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-neutral-dark-600)', margin: '0 0 32px' }}>
                실시간 구문 분석과 함께 정확한 번역 학습
              </p>
            </div>
            
              <div className="animate-on-scroll stagger-1" style={{ 
                border: '2px solid var(--color-secondary-300)', 
                borderRadius: 12, 
                overflow: 'hidden',
                background: 'white',
                boxShadow: '0 8px 32px rgba(48, 76, 110, 0.15)',
                maxHeight: '60vh',
                transition: 'all 0.3s ease'
              }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16 }}>
                {/* 왼쪽 패널 미리보기 */}
                  <div style={{ maxHeight: '350px', overflowY: 'auto', background: 'var(--color-neutral-light-300)', borderRadius: 8, padding: 12 }}>
                  <NewsLayout
                    title={demoTitleCard.originalText}
                    sentences={demoSentenceCards.slice(0, 3).map(s => ({ 
                      sentenceNumber: s.sentenceNumber, 
                      originalText: s.originalText,
                      paragraphEnd: false 
                    }))}
                    selected={null}
                    scraps={[]}
                    onSelect={() => {}}
                    onTitleScrap={() => {}}
                    isTitleScrapped={false}
                    setSentenceRef={() => () => null}
                  />
                  <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0', gap: 12 }}>
                    <NewsButton type="heart" isActive={false} />
                    <NewsButton type="link" />
                  </div>
                </div>

                {/* 오른쪽 패널 미리보기 */}
                <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  <TranslationCard
                    type="title"
                    articleId={demoArticleId}
                    sentenceNumber={undefined}
                    originalText={demoTitleCard.originalText}
                    translatedText=""
                    grammarAnalysis={demoTitleCard.grammarAnalysis}
                    tokens={[]}
                    onTranslationChange={() => {}}
                  />
                  {demoSentenceCards.slice(0, 2).map((s) => (
                    <div key={s.sentenceNumber} style={{ margin: '12px 0' }}>
                      <TranslationCard
                        type="sentence"
                        articleId={demoArticleId}
                        sentenceNumber={s.sentenceNumber}
                        originalText={s.originalText}
                        translatedText={s.translatedText}
                        grammarAnalysis={s.grammarAnalysis}
                        tokens={[]}
                        onTranslationChange={() => {}}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

          {/* 채점 결과 미리보기 - 풀스크린 */}
          <section className="fullpage-section demo-section" style={{ background: 'var(--color-neutral-light-200)', justifyContent: 'flex-start' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
              <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: 40 }}>
                <h2 style={{ fontSize: '2.5rem', margin: '0 0 16px', color: 'var(--color-neutral-dark-900)', fontWeight: 'bold' }}>AI 채점 및 피드백</h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-neutral-dark-600)', margin: '0 0 32px' }}>
                번역 정확도를 실시간으로 확인하고 맞춤형 피드백 받기
              </p>
            </div>
            
              <div className="animate-on-scroll stagger-1" style={{ 
                border: '2px solid var(--color-success-300)', 
                borderRadius: 12, 
                background: 'white',
                boxShadow: '0 8px 32px rgba(3, 107, 48, 0.15)',
                overflow: 'hidden',
                maxHeight: '60vh',
                transition: 'all 0.3s ease'
              }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16 }}>
                {/* 점수 표시 */}
                <div style={{ textAlign: 'center', padding: 20 }}>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: 'bold', 
                    color: mockReport.score >= 80 ? 'var(--color-success-700)' : 'var(--color-primary-800)',
                    margin: '0 0 8px'
                  }}>
                    {mockReport.score}점
                  </div>
                  <p style={{ color: 'var(--color-neutral-dark-600)', margin: 0 }}>전체 평균보다 높은 점수예요!</p>
                </div>

                {/* 리포트 카드 미리보기 */}
                <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  {mockReport.entries.slice(0, 2).map((e) => (
                    <div key={e.sentenceNumber} style={{ margin: '12px 0' }}>
                      <ReportCard
                        sentenceNumber={e.sentenceNumber}
                        description={e.description}
                        userAnswer={e.userAnswer}
                        correctAnswer={e.correctAnswer}
                        isCorrect={e.isCorrect}
                        aiFeedback={e.aiFeedback}
                        isBookmarked={false}
                        onToggleBookmark={() => {}}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA 섹션 - 풀스크린 */}
        <section className="fullpage-section hero-section" style={{ 
          padding: '80px 24px', 
          color: 'white',
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div className="animate-on-scroll" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <img src="/favicon.png" alt="독독해 로고" style={{ width: 48, height: 48, marginRight: 12, opacity: 0.9 }} />
            <h2 style={{ fontSize: '2.5rem', margin: '0', fontWeight: 'bold' }}>지금 시작해보세요</h2>
          </div>
          <p className="animate-on-scroll stagger-1" style={{ fontSize: '1.2rem', margin: '0 0 32px', opacity: 0.9 }}>
            무료로 시작하고, 영어 실력을 한 단계 업그레이드하세요
          </p>
          <div className="animate-on-scroll stagger-2" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button size="large" label="로그인하러 가기" onClick={() => setIsLoginOpen(true)} />
        </div>
        </section>
    </div>
  );
};

export default LandingPage;