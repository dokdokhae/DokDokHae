import "./xlCard.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";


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
  readingTime?: string | number;
  /** 좋아요 여부 */
  isLiked: boolean;
  /** 클릭 시 상세로 이동 */
  onClick: () => void;
  /** 클릭 시 좋아요 토글 */
  onToggle: () => void;
};


export const XLCard = ({
  id,
  title,
  summary,
  category,
  publishedAt,
  source,
  imageUrl,
  readingTime,
  isLiked,
  onClick,
  onToggle,
}: ArticleProps) => {

  return (
    <div className="article-card">
      <div className="article-card-img">
        <img
          src={imageUrl}
          alt={`${title} image`} />
        <button
          type="button"
        >
          <FavoriteFilled className="icon" fill={isLiked ? "var(--color-error-900)" : "transparent"} />
        </button>
      </div>
      <div className="article-card-content">
        <div className="article-card-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          <p>{source}</p>
          {readingTime && <p>{`${readingTime} min read`}</p> }
        </div>
        <div className="article-card-title">
          <h2>{title}</h2>
          <p>{summary}</p>
        </div>
      </div>
    </div>
  );
};