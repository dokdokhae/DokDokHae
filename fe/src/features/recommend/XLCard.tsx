// import { useState } from "react";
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
}: ArticleProps) => {

  // const [isLikedState, setIsLikedState] = useState<boolean>(isLiked);

  const toggleLike = () => {
    // 좋아요 토글 로직 구현
    // setIsLikedState(!isLikedState);
    // console.log(`Article ${id} is now ${!isLikedState ? "liked" : "unliked"}`);
  }

  const handleNavigate = (id: string) => {
    // 카드 클릭 시 상세 페이지로 이동하는 로직 구현
    console.log(`Navigate to article ${id}`);
  }

  return (
    <div className="article-card">
      <div className="article-card-img" onClick={() => handleNavigate(id)}>
        {imageUrl ? <img
          src={imageUrl}
          alt={`${title} image`} />
          : <img src="/src/assets/images/Logo_pic.png" alt="no image" />}
        <button
          type="button"
          onClick={toggleLike}
        >
          <FavoriteFilled className="icon" fill={isLiked ? "var(--color-error-900)" : "transparent"} />
        </button>
      </div>
      <div className="article-card-content">
        <div className="article-card-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          <p>{source}</p>
          {readingTime && <p>{`${readingTime} min read`}</p>}
        </div>
        <div className="article-card-title">
          <h2 className="heading">{title}</h2>
          <p className="summary">{summary}</p>
        </div>
      </div>
    </div>
  );
};