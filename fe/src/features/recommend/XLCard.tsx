// import { useState } from "react";
import "./xlCard.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import type { ArticleProps } from "../../components/common/ArticleCard";



export const XLCard = ({
  articleId,
  title,
  description,
  category,
  publishedAt,
  author,
  urlToImage,
  readTime,
  isLike: isLiked,
  isRead
}: ArticleProps) => {

  // const [isLikedState, setIsLikedState] = useState<boolean>(isLiked);

  const toggleLike = () => {
    // 좋아요 토글 로직 구현
    // setIsLikedState(!isLikedState);
    // console.log(`Article ${id} is now ${!isLikedState ? "liked" : "unliked"}`);
  }

  const handleNavigate = () => {
    // 카드 클릭 시 상세 페이지로 이동하는 로직 구현
    console.log(`Navigate to article ${articleId} ${isRead ? '(읽음)' : ''}`);
  }

  return (
    <div className="article-card-XL">
      <div className="article-card-XL-img" onClick={() => handleNavigate()}>
        {urlToImage ? <img
          src={urlToImage}
          alt={`${title} image`} />
          : <img src="/src/assets/images/Logo_pic.png" alt="no image" />}
        <button
          type="button"
          onClick={toggleLike}
        >
          <FavoriteFilled className="icon" fill={isLiked ? "var(--color-error-900)" : "transparent"} />
        </button>
      </div>
      <div className="article-card-XL-content">
        <div className="article-card-XL-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          <p>{author}</p>
          {readTime && <p>{`${readTime} min read`}</p>}
        </div>
        <div className="article-card-XL-title">
          <h2 className="heading">{title}</h2>
          <p className="summary">{description}</p>
        </div>
      </div>
    </div>
  );
};