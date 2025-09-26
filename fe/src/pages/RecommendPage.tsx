import { useCallback, useEffect, useRef, useState } from "react";
import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { XLCard } from "../features/recommend/XLCard";
import "./ListStyle.css";
import { apiClient } from "../services/axios";
import { getRecommendFeed } from "../services/api/article";


const RecommendPage = () => {

  const [name, setName] = useState<string>("사용자");
  const [articleList, setArticleList] = useState<ArticleProps[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasNext, setHasNext] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [firstLoading, setFistLoading] = useState<boolean>(true);
  const scrollRef = useRef<number | null>(null); // 타입 명시

  useEffect(() => {
    const fetchData = async () => {
      // 이미 로딩 중이거나 더 이상 데이터가 없다면 실행하지 않음
      if (isLoading || !hasNext) return;

      setIsLoading(true);

      // ✅ 1. 스크롤 위치 저장 (새 데이터를 불러오기 직전의 위치)
      // `page`가 1보다 클 때만 위치를 저장하여 첫 로딩 시에는 맨 위로 유지
      if (page > 1) {
        scrollRef.current = document.documentElement.scrollTop;
        console.log(scrollRef);
      }

      try {
        const [meRes, articlesRes] = await Promise.all([
          page === 1 ? apiClient.get("/api/biz/v1/me") : Promise.resolve({ data: {} }), // 첫 페이지에서만 사용자 정보 요청
          getRecommendFeed(page)
        ]);
        if (page === 1 && meRes.data.data) {
          setName(meRes.data.data.name);
        }
        if (articlesRes) {
          setArticleList((prev) => [...prev, ...articlesRes.articles]);
          setHasNext(articlesRes.pagination.has_next);
        }
      } catch (error) {
        console.log("추천 피드 조회 실패:", error);
      } finally {
        setIsLoading(false);
        if (firstLoading) setFistLoading(false);
      };
    }
    if (hasNext) {
      fetchData();
    }
  }, [page, hasNext]); // isLoading을 의존성 배열에서 제거하여 로딩 중 중복 호출 방지


  // ✅ 2. 로딩 완료 후 스크롤 위치 복원
  useEffect(() => {
    // 로딩이 끝났고 저장된 스크롤 위치가 있을 때만 복원
    if (!isLoading && scrollRef.current !== null) {
      window.scrollTo({
        top: scrollRef.current,
        behavior: 'instant' // 즉시 이동하여 화면 흔들림 방지
      });
      scrollRef.current = null; // 초기화
    }
  }, [isLoading]);


  // ----------------------------------------------------
  // 3. 스크롤 이벤트 감지 로직 (scrollend 대신 scroll 사용)
  // ----------------------------------------------------
  const handleScroll = useCallback(() => {
    // 이미 로딩 중이거나, 더 이상 데이터가 없으면 중단
    if (isLoading || !hasNext) return;

    const { scrollTop, clientHeight, scrollHeight } = document.documentElement;

    // 스크롤이 하단 100px 이내에 도달했을 때
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      setPage((prev) => prev + 1);
    }
  }, [isLoading, hasNext]); // 의존성 배열에 isLoading과 hasNext 추가


  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]); // handleScroll이 변경될 때만 이벤트 리스너를 다시 등록


  if (firstLoading) {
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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: "center",
        alignItems: 'flex-start',
        margin: "0 auto"
      }}
      className="flex-item"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: "center",
          alignItems: 'flex-start',
          padding: '50px 0',
          gap: '20px',
        }}
      >
        <h2>{name}님이 좋아하실 만한 기사예요</h2>
        {articleList && articleList.length > 0 ? (
          <>
            <XLCard {...articleList[0]} />
            {articleList.length > 1 && (
              <>
                <hr
                  style={{
                    width: "100%",
                    border: "none",
                    borderTop: "1px solid #e4e4e4",
                    margin: "24px 0",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    gap: "40px",
                    flexWrap: "wrap",
                  }}
                >
                  {articleList.slice(1).map((article) => (
                    <ArticleCard key={article.articleId} {...article} />
                  ))}
                </div>
              </>
            )}

            {/* ✅ 로딩 중일 때 현재 목록 아래에 스피너 표시 */}
            {isLoading && (
              <div style={{ textAlign: 'center', width: '100%', padding: '20px 0' }}>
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
              </div>
            )}

            {/* 더 이상 데이터가 없을 때 */}
            {!hasNext && (
              <div style={{ textAlign: 'center', width: '100%', padding: '40px 0', color: '#888' }}>
                <hr />
              </div>
            )}

          </>
        ) : (
          <p>기사를 불러오는 중 오류가 발생했습니다.</p>
        )}
      </div>
    </div>
  )
}


export default RecommendPage;