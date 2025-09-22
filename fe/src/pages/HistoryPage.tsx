import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { Suspense } from "react";
import ListLoading from "./ListLoading";
import "./ListStyle.css";

const articleList: ArticleProps[] = [
  {
    articleId: 1,
    title: "AI breakthroughs in 2025 are reshaping the tech landscape",
    description: "Discover how AI is transforming industries worldwide.",
    category: "Culture & Arts",
    publishedAt: "2025-09-01",
    url: "https://www.bbc.co.uk/news/articles/ai-2025",
    urlToImage: "https://picsum.photos/400?random=2",
    exp: 3,
    articleLike: false,
    isRead: true,
  },
  {
    articleId: 2,
    title: "Global markets see unexpected growth in Q3",
    description: "Stock exchanges are reporting a surprising rebound.",
    category: "Culture & Arts",
    publishedAt: "2025-08-28",
    url: "https://www.ft.com/content/markets-growth",
    urlToImage: null,
    exp: 3,
    articleLike: false,
    isRead: true,
  },
  {
    articleId: 3,
    title: "New discoveries in quantum computing",
    description: "Scientists have developed faster algorithms for quantum processors.",
    category: "Culture & Arts",
    publishedAt: "2025-08-20",
    url: "https://www.nature.com/articles/quantum-2025",
    urlToImage: "https://picsum.photos/400?random=2",
    exp: 3,
    articleLike: true,
    isRead: true,
  },
  {
    articleId: 4,
    title: "Cultural festivals return across Europe",
    description: "From Venice to Berlin, culture and art events are back in full swing.",
    category: "Culture & Arts",
    publishedAt: "2025-08-15",
    url: "https://www.theguardian.com/culture-festival",
    urlToImage: null,
    exp: 3,
    articleLike: true,
    isRead: true,
  },
];

const HistoryPage = () => {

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

          <h2>내가 읽은 기사들</h2>
          <div
            style={{
              display: 'flex',
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            {articleList.map((article) => (
              <ArticleCard key={article.articleId} {...article} />
            ))}
          </div>
        </div>
      </div>
    </Suspense>
  )
}

export default HistoryPage;