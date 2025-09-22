import { Suspense } from "react";
import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { XLCard } from "../features/recommend/XLCard";
import "./ListStyle.css";
import ListLoading from "./ListLoading";


const username = "홍길동"; // 예시 사용자 이름
const articleList: ArticleProps[] = [
  {
    articleId: 1,
    title: "AI breakthroughs in 2025 are reshaping the tech landscape AI breakthroughs in 2025 are reshaping the tech landscape AI breakthroughs in 2025 are reshaping the tech landscape",
    description: "Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide. Discover how AI is transforming industries worldwide.Discover how AI is transforming industries worldwide. Discover how AI is transforming industries worldwide. Discover how AI is transforming industries worldwide.",
    category: "News & Politics",
    publishedAt: "2025-09-01",
    // author: "BBC News",
    url: "https://www.bbc.co.uk/news/articles/ai-2025",
    urlToImage: "https://picsum.photos/640?random=3",
    exp: 3,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 2,
    title: "Global markets see unexpected growth in Q3",
    description: "Stock exchanges are reporting a surprising rebound.",
    category: "Business & Economy",
    publishedAt: "2025-08-28",
    // author: "Financial Times",
    url: "https://www.ft.com/content/markets-growth",
    urlToImage: "https://picsum.photos/400?random=10",
    exp: 4,
    articleLike: true,
    isRead: true,
  },
  {
    articleId: 3,
    title: "New discoveries in quantum computing",
    description: "Scientists have developed faster algorithms for quantum processors.",
    category: "Science & Technology",
    publishedAt: "2025-08-20",
    // author: "Nature",
    url: "https://www.nature.com/articles/quantum-2025",
    urlToImage: "https://picsum.photos/400?random=4",
    exp: 4,
    articleLike: true,
    isRead: true,
  },
  {
    articleId: 4,
    title: "Cultural festivals return across Europe",
    description: "From Venice to Berlin, culture and art events are back in full swing.",
    category: "Culture & Arts",
    publishedAt: "2025-08-15",
    // author: "The Guardian",
    url: "https://www.theguardian.com/culture-festival",
    urlToImage: null,
    exp: 4,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 5,
    title: "Breakthrough in renewable hydrogen production",
    description: "New methods make hydrogen energy cheaper and more efficient.",
    category: "Culture & Arts",
    publishedAt: "2025-07-30",
    // author: "MIT Tech Review",
    url: "https://www.technologyreview.com/hydrogen",
    urlToImage: "https://placehold.co/400x266",
    exp: 4,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 6,
    title: "Global warming continues to rise",
    description: "New data shows global temperature rise accelerating.",
    category: "Culture & Arts",
    publishedAt: "2025-07-25",
    // author: "National Geographic",
    url: "https://www.nationalgeographic.com/climate",
    urlToImage: null,
    exp: 4,
    articleLike: true,
    isRead: true,
  },
  {
    articleId: 7,
    title: "Sports world shocked by unexpected results",
    description: "Major upsets in football and basketball tournaments.",
    category: "Sports",
    publishedAt: "2025-07-22",
    // author: "ESPN",
    url: "https://www.espn.com/news/unexpected",
    urlToImage: "https://placehold.co/400x266",
    exp: 4,
    articleLike: true,
    isRead: true,
  },
  {
    articleId: 8,
    title: "Lifestyle changes for better mental health",
    description: "Experts recommend simple daily routines for a healthier mind.",
    category: "Culture & Arts",
    publishedAt: "2025-07-18",
    // author: "Healthline",
    url: "https://www.healthline.com/mental-health",
    urlToImage: "https://placehold.co/400x266",
    exp: 4,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 9,
    title: "Political shifts in Asia reshaping alliances",
    description: "Key nations form new agreements amid regional tensions.",
    category: "Culture & Arts",
    publishedAt: "2025-07-10",
    // author: "Reuters",
    url: "https://www.reuters.com/politics/asia",
    urlToImage: null,
    exp: 4,
    articleLike: true,
    isRead: false,
  },
  {
    articleId: 10,
    title: "Opinion: The future of democracy in a digital age",
    description: "What challenges and opportunities does digitalization bring?",
    category: "Opinion",
    publishedAt: "2025-07-01",
    // author: "NY Times",
    url: "https://www.nytimes.com/opinion/democracy-digital",
    urlToImage: "https://placehold.co/400x266",
    exp: 4,
    articleLike: true,
    isRead: true,
  },
];

const RecommendPage = () => {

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
          <h2>{username}님이 좋아하실 만한 기사예요</h2>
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