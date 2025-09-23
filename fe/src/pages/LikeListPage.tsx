import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { Suspense, useEffect, useState } from "react";
import "./ListStyle.css";
import ListLoading from "./ListLoading";
import { apiClient } from "../services/axios";



const LikeListPage = () => {

  const [articleList, setArticleList] = useState<ArticleProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(
          "/api/biz/v1/articles/likes");
        setArticleList(response.data.data.articles);
      } catch (error) {
        console.log("error", error);
      }
    }
    fetchData();
  }, [])

  return (
    <Suspense fallback={<ListLoading />}>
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

          <h2>좋아요한 기사들</h2>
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
              <p>좋아요한 기사가 없어요</p>
            )}
          </div>
        </div>
      </div>
    </Suspense>
  )
}

export default LikeListPage;