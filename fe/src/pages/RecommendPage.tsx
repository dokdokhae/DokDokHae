import { useEffect, useState } from "react";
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
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [meRes, articlesRes] = await Promise.all([
          apiClient.get("/api/biz/v1/me"),
          getRecommendFeed(page)
        ]);
        if (meRes.data.data) {
          setName(meRes.data.data.name);
        }
        if (articlesRes) {
          setArticleList((prev) => [...prev, ...articlesRes.articles]);
          setHasNext(articlesRes.hasNext);
        }
      } catch (error) {
        console.log("추천 피드 조회 실패:", error);
      } finally {
        setIsLoading(false);
      };
    }

    if (hasNext) {
      fetchData();
    }
    console.log(articleList);
  }, [page]);


  // ✅ scrollend 이벤트 감지
  useEffect(() => {
    const handleScrollEnd = () => {
      if (hasNext) {
        setPage((prev) => prev + 1);
      }
    };
    document.addEventListener("scrollend", handleScrollEnd);

    return () => {
      document.removeEventListener("scrollend", handleScrollEnd);
    };
  }, [hasNext]);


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
          </>
        ) : (
          <p>기사를 불러오는 중 오류가 발생했습니다.</p>
        )}
      </div>
    </div>
  )
}


export default RecommendPage;