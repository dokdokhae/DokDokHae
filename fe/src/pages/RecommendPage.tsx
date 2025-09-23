import { Suspense, useEffect, useState } from "react";
import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { XLCard } from "../features/recommend/XLCard";
import "./ListStyle.css";
import ListLoading from "./ListLoading";
import { apiClient } from "../services/axios";
import { getRecommendFeed } from "../services/api/article";


const RecommendPage = () => {

  const [name, setName] = useState<string>("사용자");
  const [articleList, setArticleList] = useState<ArticleProps[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasNext, setHasNext] = useState<boolean>(true);

  useEffect(() => {
    // console.log("불러오자")
    const fetchData = async () => {
      try {
        const [meRes, articlesRes] = await Promise.all([
          apiClient.get("/api/biz/v1/me"),
          getRecommendFeed(page)
        ]);
        if (meRes.data.data) {
          setName(meRes.data.data.name);
        }
        if (articlesRes.data.data) {
          // console.log(articlesRes.data.data.articles)
          setArticleList((prev) => [...prev, ...articlesRes.data.data.articles]);
          setHasNext(articlesRes.data.data.hasNext);
        }
      } catch (error) {
        console.log("error", error);
      }
    }

    if (hasNext) {
      fetchData();
    }
    console.log(articleList);
  }, [page]);


  // ✅ scrollend 이벤트 감지
  useEffect(() => {
    // console.log("끝이다")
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

  console.log(articleList, articleList.length, articleList.slice(1));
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
    </Suspense>
  )
}


export default RecommendPage;