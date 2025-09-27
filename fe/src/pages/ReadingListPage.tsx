import "./ListStyle.css";
import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { useEffect, useState } from "react";
import { apiClient } from "../services/axios";


const ReadingListPage = () => {

  const [articleList, setArticleList] = useState<ArticleProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get(
          "/api/biz/v1/articles/autosaves");
        setArticleList(response.data.data.articles);
      } catch (error) {
        console.log("읽고 있는 기사 목록 불러오기 실패:", error);
      } finally {
        setIsLoading(false);
      };
    }
    fetchData();
  }, [])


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

        <h2>읽고 있는 기사들</h2>
        <div
          style={{
            display: 'flex',
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          {articleList && articleList.length > 0 ? (
            articleList.map((article) => (
              <ArticleCard key={article.articleId} {...article} />
            ))
          ) : (
            <p>읽고 있는 기사가 없어요</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReadingListPage;