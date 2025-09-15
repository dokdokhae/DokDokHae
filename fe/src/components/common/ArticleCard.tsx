import "./articleCard.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import TimeIcon from "../../assets/icons/hourglass_bottom_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg?react";

export interface ArticleProps {
  /** 고유 ID */
  articleId: number;
  /** 기사의 제목 */
  title: string;
  /** 요약 */
  description?: string;
  /** 카테고리 */
  category: "category" | "Politics" | "Business" | "Science & Tech" | "Culture" | "Sports" | "Lifestyle" | "Society" | "Opinion";
  /** 발행일 */
  publishedAt: string;
  // /** 신문사 */
  // author: string;
  /** 원문 url */
  url?: string;
  /** 대표 이미지 */
  urlToImage?: string | null;
  /** 읽는 데 거리는 시간 (분) */
  readTime?: string | number;
  /** 좋아요 여부 */
  isLike: boolean;
  /** 읽었는지 여부 */
  isRead?: boolean;
};


export const ArticleCard = ({
  articleId,
  title,
  category,
  publishedAt,
  // author,
  urlToImage,
  readTime,
  isLike,
  isRead
}: ArticleProps) => {

  const handleNavigate = () => {
    // 카드 클릭 시 상세 페이지로 이동하는 로직 구현
    console.log(`Navigate to article ${articleId} ${isRead ? '(읽음)' : ''}`);
  }

  const LikeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // 이미지로 이벤트 전파 차단
    console.log(`Toggle like for article ${articleId}`);
  }


  return (
    <div className="article-card">
      <div className="article-card-img" onClick={() => handleNavigate()}>
        {urlToImage ? <img
          src={urlToImage}
          alt={`${title} image`} />
          : <img src="/src/assets/images/Logo_pic.png" alt="no image" />}
        <button
          type="button"
          onClick={LikeToggle}
        >
          <FavoriteFilled
            className={`icon ${isLike ? "liked" : ""}`}
            fill={isLike ? "var(--color-error-900)" : "transparent"}
          />
        </button>
      </div>
      <div className="article-card-content">
        <div className="article-card-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          {/* <p>{author}</p> */}
          {readTime && <p><TimeIcon className="icon" />{`${readTime} min`}</p>}
        </div>
        <div className="article-card-title">
          <h3>{title}</h3>
        </div>
      </div>
    </div>
  );
};