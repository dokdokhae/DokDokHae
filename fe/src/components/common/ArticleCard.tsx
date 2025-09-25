import "./articleCard.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import { useState } from "react";
import { likeArticle, unlikeArticle } from "../../services/api/article";
import { useNavigate } from "react-router-dom";
import LogoPic from "../../assets/images/Logo_pic.png";

export interface ArticleProps {
  /** 고유 ID */
  articleId: string | number;
  /** 기사의 제목 */
  title: string;
  /** 요약 */
  description?: string;
  /** 카테고리 */
  category: "News & Politics" | "Business & Economy" | "Science & Technology" | "Culture & Arts" | "Sports" | "Lifestyle & Health" | "Society" | "Opinion";
  /** 발행일 */
  publishedAt: string;
  /** 원문 url */
  url?: string;
  /** 대표 이미지 */
  urlToImage?: string | null;
  /** kB 단위의 용량 */
  exp?: number;
  /** 좋아요 여부 */
  articleLike: boolean;
  /** 읽었는지 여부 */
  articleRead: boolean;
  /** 클릭 가능 여부 */
  isClickable?: boolean;
}


export const ArticleCard = ({
  articleId,
  title,
  category,
  publishedAt,
  // author,
  urlToImage,
  exp,
  articleLike,
  articleRead,
  isClickable = true,
}: ArticleProps) => {
  const navigate = useNavigate();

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

  const [like, setLike] = useState(articleLike);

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
    <div className={`article-card ${isClickable ? '' : 'not-clickable'}`}>
      <div
        className={`article-card-img-container ${urlToImage && 'loading'}`}
        onClick={() => handleNavigate()}
      >
        {urlToImage ? (
          <img
            src={urlToImage}
            alt={`${title} image`}
            onLoad={e => loadReal(e.currentTarget)}
          />
        ) : (
          <img src={LogoPic} alt="no image" className="loaded" />
        )}
        <button type="button" onClick={handleLike}>
          <FavoriteFilled
            className={`icon ${like ? 'liked' : ''}`}
            fill={like ? "var(--color-error-900)" : "transparent"}
          />
        </button>
      </div>
      <div className="article-card-content">
        <div className="article-card-info">
          <p className="category">{category}</p>
          <p>{publishedAt}</p>
          {exp && <p>{exp} kB</p>}
          {articleRead && <p className="category" style={{ background: "var(--color-primary-900)" }}>read</p>}
        </div>
        <div className="article-card-title" onClick={handleNavigate}>
          <h3>{title}</h3>
        </div>
      </div>
    </div>
  );
};