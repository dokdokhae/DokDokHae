import { Suspense, useEffect, useState } from "react";
import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { XLCard } from "../features/recommend/XLCard";
import "./ListStyle.css";
import ListLoading from "./ListLoading";
import { apiClient } from "../services/axios";

const dummy : ArticleProps[] = [
  {
    articleId: 1,
    title: "AI breakthroughs in 2025 are reshaping the tech landscape",
    description: "Discover how AI is transforming industries worldwide.",
    category: "Science & Technology",
    publishedAt: "2025-09-01",
    url: "https://www.bbc.co.uk/news/articles/ai-2025",
    urlToImage: "https://picsum.photos/400?random=2",
    exp: 4,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 2,
    title: "Global markets see unexpected growth in Q3",
    description: "Stock exchanges are reporting a surprising rebound.",
    category: "Science & Technology",
    publishedAt: "2025-08-28",
    url: "https://www.ft.com/content/markets-growth",
    urlToImage: null,
    exp: 4,
    articleLike: true,
    isRead: true,
  },
];


const RecommendPage = () => {

  const [name, setName] = useState<string>("사용자");
  const [articleList, setArticleList] = useState<ArticleProps[]>([]);

  
  useEffect(() => {
    setArticleList(dummy);
    const fetchData = async () => {
      try {
        const meRes = await apiClient.get(
          "/api/biz/v1/me"
        );
        // const [meRes, articlesRes] = await Promise.all([
          // apiClient.get("/api/biz/v1/me"),
          // apiClient.get("/api/v1/ai/feed"),
        // ]);
        if (meRes.data.data) {  
          setName(meRes.data.data.name);
        }
        // if (articlesRes.data) {
        //   setArticleList(articlesRes.data.articles);
        // }
      } catch (error) {
        console.log("error", error);
      }
    }
    fetchData();
  },  [])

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
          <h2>{name}님이 좋아하실 만한 기사예요</h2>
          <XLCard {...articleList[0]} />
          <hr style={{ width: "100%", border: "none", borderTop: "1px solid #e4e4e4", margin: "24px 0" }} />
          <div
            style={{
              display: 'flex',
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            {articleList.slice(1).map((article) => (
              <ArticleCard key={article.articleId} {...article} />
            ))}
          </div>
        </div>
      </div>
    </Suspense>
  )
}

export default RecommendPage;