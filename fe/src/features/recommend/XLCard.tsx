import "./xlCard.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import type { ArticleProps } from "../../components/common/ArticleCard";
import { useState } from "react";
import { likeArticle, unlikeArticle } from "../../services/api/article";
import { useNavigate } from "react-router-dom";
import LogoPic from "../../assets/images/Logo_pic.png";


export const XLCard = ({
  articleId,
  title,
  description,
  category,
  publishedAt,
  urlToImage,
  exp,
  articleLike,
  articleRead,
  isClickable = true,
}: ArticleProps) => {

  const navigate = useNavigate();
  const [like, setLike] = useState(articleLike);

  const handleNavigate = () => {
    if (!isClickable) return;
    // 카드 클릭 시 상세 페이지로 이동하는 로직 구현
    console.log(`Navigate to article ${articleId} ${articleRead ? '(읽음)' : ''}`);
    if (articleRead) {
      navigate(`/report/${articleId}`);
    } else {
      navigate(`/translate/${articleId}`);
    };
  };


  const handleLike = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      setLike((v) => !v);
      if (!like) await likeArticle(articleId.toString());
      else await unlikeArticle(articleId.toString());
    } catch (e) {
      // 실패 시 롤백
      setLike((v) => !v);
      console.error('기사 좋아요 토글 실패', e);
    }
  };

  function loadReal(img: HTMLImageElement) {
    img.onload = null;
    img.className = "loaded"
  }

  return (
    <div className={`article-card-XL ${isClickable ? '' : 'not-clickable'}`}>
      <div className={`article-card-XL-img ${urlToImage && "loaded"}`} onClick={() => handleNavigate()}>
        {urlToImage ?
          <img
            src={urlToImage}
            alt={`${title} image`}
            onLoad={e => loadReal(e.currentTarget)}
          />
          : <img src={LogoPic} alt="no image" className="loaded" />}
        <button
          type="button"
          onClick={handleLike}
        >
          <FavoriteFilled
            className={`icon ${like ? "liked" : ""}`}
            fill={like ? "var(--color-error-900)" : "transparent"} />
        </button>
      </div>
      <div className="article-card-XL-content">
        <div className="article-card-XL-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          {exp && <p>{exp} kB</p>}
          {articleRead && <p className="category" style={{ background: "var(--color-primary-900)" }}>read</p>}
        </div>
        <div className="article-card-XL-title" onClick={() => handleNavigate()} >
          <h2 className="heading">{title}</h2>
          <p className="summary">{description}</p>
        </div>
      </div>
    </div>
  );
};