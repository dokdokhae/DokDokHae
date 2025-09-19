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
  // author,
  urlToImage,
  storage,
  isLike,
  isRead
}: ArticleProps) => {

  // const [isLikedState, setIsLikedState] = useState<boolean>(isLiked);

  const LikeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // 이미지로 이벤트 전파 차단
    console.log(`Toggle like for article ${articleId}`);
  }


  const handleNavigate = () => {
    // 카드 클릭 시 상세 페이지로 이동하는 로직 구현
    console.log(`Navigate to article ${articleId} ${isRead ? '(읽음)' : ''}`);
  }

  function loadReal(img: HTMLImageElement) {
    img.onload = null;
    img.className = "loaded"
  }

  return (
    <div className="article-card-XL">
      <div className={`article-card-XL-img ${urlToImage && "loaded"}`} onClick={() => handleNavigate()}>
        {urlToImage ? 
          <img
            src={urlToImage}
            alt={`${title} image`}
            onLoad={e => loadReal(e.currentTarget)}
          />
          : <img src="/src/assets/images/Logo_pic.png" alt="no image" className="loaded" />}
        <button
          type="button"
          onClick={LikeToggle}
        >
          <FavoriteFilled
            className={`icon ${isLike ? "liked" : ""}`}
            fill={isLike ? "var(--color-error-900)" : "transparent"} />
        </button>
      </div>
      <div className="article-card-XL-content">
        <div className="article-card-XL-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          {storage && <p>{storage} kB</p>}
        </div>
        <div className="article-card-XL-title">
          <h2 className="heading">{title}</h2>
          <p className="summary">{description}</p>
        </div>
      </div>
    </div>
  );
};