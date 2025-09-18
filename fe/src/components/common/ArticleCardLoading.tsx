import "./articleCard.css";

export const ArticleCardLoading = () => {

  return (
    <div className="article-card" >
      <div className={"article-card-img-container loading"}>
      </div>
      <div className="article-card-content">
        <div className="article-card-info">
          <p className="category" style={{ background: "var(--color-neutral-light-500)", color:"var(--color-neutral-light-500)", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"}}>category</p>
          <p className="category" style={{ background: "var(--color-neutral-light-500)", color:"var(--color-neutral-light-500)", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"}}>category</p>
          <p className="category" style={{ background: "var(--color-neutral-light-500)", color:"var(--color-neutral-light-500)", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"}}>category</p>
        </div>
        <div className="article-card-title" style={{height: "100px" ,background: "var(--color-neutral-light-500)", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"}}>
        </div>
      </div>
    </div>
  );
};