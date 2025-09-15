import { ArticleCard } from "../components/common/ArticleCard";
import type { ArticleProps } from "../components/common/ArticleCard";
import { XLCard } from "../features/recommend/XLCard";

const username = "홍길동"; // 예시 사용자 이름
const articleList: ArticleProps[] = [
    {
        articleId: 1,
        title: "AI breakthroughs in 2025 are reshaping the tech landscape",
        description: "Discover how AI is transforming industries worldwide.",
        category: "Science & Tech",
        publishedAt: "2025-09-01",
        // author: "BBC News",
        url: "https://www.bbc.co.uk/news/articles/ai-2025",
        urlToImage: "https://picsum.photos/2500/1667?random=3",
        readTime: 3,
        isLike: true,
        isRead: false,
    },
    {
        articleId: 2,
        title: "Global markets see unexpected growth in Q3",
        description: "Stock exchanges are reporting a surprising rebound.",
        category: "Business",
        publishedAt: "2025-08-28",
        // author: "Financial Times",
        url: "https://www.ft.com/content/markets-growth",
        urlToImage: "https://picsum.photos/2500/1667?random=10",
        readTime: 4,
        isLike: true,
        isRead: true,
    },
    {
        articleId: 3,
        title: "New discoveries in quantum computing",
        description: "Scientists have developed faster algorithms for quantum processors.",
        category: "Science & Tech",
        publishedAt: "2025-08-20",
        // author: "Nature",
        url: "https://www.nature.com/articles/quantum-2025",
        urlToImage: "https://picsum.photos/2500/1667?random=4",
        readTime: 5,
        isLike: false,
        isRead: true,
    },
    {
        articleId: 4,
        title: "Cultural festivals return across Europe",
        description: "From Venice to Berlin, culture and art events are back in full swing.",
        category: "Culture",
        publishedAt: "2025-08-15",
        // author: "The Guardian",
        url: "https://www.theguardian.com/culture-festival",
        urlToImage: null,
        readTime: 2,
        isLike: true,
        isRead: false,
    },
    {
        articleId: 5,
        title: "Breakthrough in renewable hydrogen production",
        description: "New methods make hydrogen energy cheaper and more efficient.",
        category: "Science & Tech",
        publishedAt: "2025-07-30",
        // author: "MIT Tech Review",
        url: "https://www.technologyreview.com/hydrogen",
        urlToImage: "https://placehold.co/400x266",
        readTime: 6,
        isLike: true,
        isRead: false,
    },
    {
        articleId: 6,
        title: "Global warming continues to rise",
        description: "New data shows global temperature rise accelerating.",
        category: "Science & Tech",
        publishedAt: "2025-07-25",
        // author: "National Geographic",
        url: "https://www.nationalgeographic.com/climate",
        urlToImage: null,
        readTime: 3,
        isLike: true,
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
        readTime: 4,
        isLike: true,
        isRead: true,
    },
    {
        articleId: 8,
        title: "Lifestyle changes for better mental health",
        description: "Experts recommend simple daily routines for a healthier mind.",
        category: "Lifestyle",
        publishedAt: "2025-07-18",
        // author: "Healthline",
        url: "https://www.healthline.com/mental-health",
        urlToImage: "https://placehold.co/400x266",
        readTime: 2,
        isLike: false,
        isRead: false,
    },
    {
        articleId: 9,
        title: "Political shifts in Asia reshaping alliances",
        description: "Key nations form new agreements amid regional tensions.",
        category: "Politics",
        publishedAt: "2025-07-10",
        // author: "Reuters",
        url: "https://www.reuters.com/politics/asia",
        urlToImage: null,
        readTime: 5,
        isLike: true,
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
        readTime: 7,
        isLike: true,
        isRead: true,
    },
];

const RecommendPage = () => {

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: "center",
                alignItems: 'flex-start',
                width: '1280px',
                padding: '50px 0px',
                margin: '0 auto',
                gap: '20px',
            }}
        >
            <h2>{username}님이 좋아하실 만한 기사예요</h2>
            <XLCard {...articleList[0]} />
            <hr style={{ width: "100%", border: "none", borderTop: "1px solid #e4e4e4", margin: "24px 0" }} />
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '40px',
                }}
            >
                {articleList.slice(1).map((article) => (
                    <ArticleCard key={article.articleId} {...article} />
                ))}
            </div>
        </div>
    )
}

export default RecommendPage;