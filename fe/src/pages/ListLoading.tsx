// import { useEffect } from "react";
import { ArticleCardLoading } from "../components/common/ArticleCardLoading";
import "./ListStyle.css";

const ListLoading = () => {

  // useEffect(() => {
  //   console.log("suspense 작동")
  // })

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: "center",
        alignItems: 'flex-start',
        margin: "0 auto",
      }}
      className="flex-item flex-item-loading"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: "center",
          alignItems: 'flex-start',
          padding: '50px 0',
          gap: '20px',
        }}
      >

        <h2
          style={{
            background: "var(--color-neutral-light-500)",
            borderRadius: "6px",
            color: "var(--color-neutral-light-500)",
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >좋아요한 기사들</h2>
        <div
          style={{
            display: 'flex',
            gap: "40px",
            margin: "0 auto",
            flexWrap: "wrap",
          }}
        >
          <ArticleCardLoading />
          <ArticleCardLoading />
          <ArticleCardLoading />
          <ArticleCardLoading />
          <ArticleCardLoading />
          <ArticleCardLoading />
        </div>
      </div>
    </div>
  )
}

export default ListLoading;