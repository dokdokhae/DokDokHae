import "./articleCard.css";

export interface ArticleProps {
  /** 고유 ID */
  id: string;
  /** 기사의 제목 */
  title: string;
  /** 요약 */
  summary?: string;
  /** 카테고리 */
  category: "category" | "business" | "entertainment" | "general" | "health" | "science" | "sports" | "technology";
  /** 발행일 */
  publishedAt: string;
  /** 신문사 */
  source: string;
  /** 대표 이미지 */
  imageUrl?: string;
  /** 읽는 데 거리는 시간 (분) */
  readingTime?: number;
  /** 좋아요 여부 */
  isLiked: boolean;
  /** 클릭 시 상세로 이동 */
  onClick: () => void;
};


export const ArticleCard = ({
  id = "id",
  title = "title",
  summary = "summary",
  category = "category",
  publishedAt = "2025-09-09",
  source = "source",
  imageUrl = "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
  readingTime = 10,
  isLiked = true,
  onClick,
}: ArticleProps) => {

  return (
    <div
      className="article-card"
    >
      <div
        className="article-card-img">
        <img
          src={imageUrl}
          alt={`${title} image`} />
      </div>
      <div className="article-card-info">
        <p className="category">{category}</p>
        <p>{publishedAt}</p>
        <p>{source}</p>
        <p>{`${readingTime} min read`}</p>
      </div>
      <div className="article-card-content">
        <h3>{title}</h3>
        <p className="p1">{summary}</p>
      </div>
      <div
        className="article-card-readmore"
      >
        <span className="p1">Read more</span>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=chevron_forward" />
        <span className="material-symbols-outlined">chevron_forward</span>
      </div>
    </div>
  );
};