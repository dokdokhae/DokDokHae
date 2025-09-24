import { useSearchParams } from "react-router-dom";
import ErrorIcon from "../assets/icons/error_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import { CategoryGroup } from "../features/search/CategoryGroup";
import type { ArticleProps } from "../components/common/ArticleCard";
import { ArticleCard } from "../components/common/ArticleCard";
import { Suspense, useEffect, useState } from "react";
import type { CategoryProps } from "../features/search/Category";
import "./ListStyle.css";
import ListLoading from "./ListLoading";
import { getSearchResult } from "../services/api/article";

// api 요청해서 받아올 것.
// const dummy: ArticleProps[] = [
//   {
//     articleId: 1,
//     title: "AI breakthroughs in 2025 are reshaping the tech landscape AI breakthroughs in 2025 are reshaping the tech landscape AI breakthroughs in 2025 are reshaping the tech landscape",
//     description: "Discover how AI is transforming industries worldwide.",
//     category: "Science & Technology",
//     publishedAt: "2025-09-01",
//     // author: "BBC News",
//     url: "https://www.bbc.co.uk/news/articles/ai-2025",
//     urlToImage: "https://picsum.photos/400?random=3",
//     exp: 3,
//     articleLike: true,
//     isRead: false,
//   },
//   {
//     articleId: 2,
//     title: "Global markets see unexpected growth in Q3",
//     description: "Stock exchanges are reporting a surprising rebound.",
//     category: "Business & Economy",
//     publishedAt: "2025-08-28",
//     // author: "Financial Ti/mes",
//     url: "https://www.ft.com/content/markets-growth",
//     urlToImage: "https://picsum.photos/400?random=10",
//     exp: 3,
//     articleLike: true,
//     isRead: true,
//   },
//   {
//     articleId: 3,
//     title: "New discoveries in quantum computing",
//     description: "Scientists have developed faster algorithms for quantum processors.",
//     category: "Culture & Arts",
//     publishedAt: "2025-08-20",
//     // author: "Nature",
//     url: "https://www.nature.com/articles/quantum-2025",
//     urlToImage: "https://picsum.photos/400?random=4",
//     exp: 3,
//     articleLike: true,
//     isRead: true,
//   },
// ];



const categoryInitialStates: CategoryProps[] = [
  { item: "News & Politics", state: "deactivated" },
  { item: "Business & Economy", state: "deactivated" },
  { item: "Science & Technology", state: "deactivated" },
  { item: "Culture & Arts", state: "deactivated" },
  { item: "Sports", state: "deactivated" },
  { item: "Lifestyle & Health", state: "deactivated" },
  { item: "Society", state: "deactivated" },
  { item: "Opinion", state: "deactivated" },
]


const SearchPage = () => {
  const [articleList, setArticleList] = useState<ArticleProps[]>([]);
  const [categories, setCategories] = useState<CategoryProps[]>(categoryInitialStates);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [searchParams] = useSearchParams()
  const keyword = searchParams.get("keyword") || "";
  const isResult: boolean = articleList.length > 0;

  // keywordrk 변경될 때마다 categories를 업데이트
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getSearchResult(keyword);
        if (response.articles) {
          setArticleList(response.articles)
          // 카테고리 상태 업데이트

          const responseCategories = new Set(response.articles.map((article: ArticleProps) => article.category));

          setCategories(
            categoryInitialStates.map((cat) =>
              responseCategories.has(cat.item)
                ? { ...cat, state: "activated" }
                : { ...cat, state: "deactivated" }
            )
          );

        }
      } catch (error) {
        console.log("검색 요청 실패:", error);
      };
    };
    fetchData();
  }, [keyword]);


  // 선택된 카테고리(state가 "selected"인 것) 추출
  const filteredArticles = selectedCategories.length > 0
    ? articleList.filter(article => selectedCategories.includes(article.category))
    : articleList;


  // handleSelect에서 selectedCategories도 업데이트
  const handleSelect = (item: string) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.item === item
          ? { ...cat, state: cat.state === "selected" ? "activated" : "selected" }
          : cat
      )
    );
    setSelectedCategories(prev => {
      if (prev.includes(item)) {
        return prev.filter(cat => cat !== item);
      } else {
        return [...prev, item];
      }
    });
  };


  return (
    <Suspense fallback={<ListLoading />}>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: "center",
          alignItems: 'flex-start',
          margin: "0 auto",
          maxWidth: "1280px",
        }}
        className="flex-item"
      >
        <div
          style={{
            width: "100%",
            display: 'flex',
            flexDirection: 'column',
            justifyContent: "center",
            alignItems: 'flex-start',
            padding: '50px 0',
            gap: '20px',
          }}
        >
          {/* 검색어와 결과의 길이 */}
          <div
            style={{
              display: "flex",
              width: "100%",
              flexDirection: "column",
              gap: "10px",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                maxWidth: "1280px",
              }}
            >
              <h2
                style={{
                  width: "content-fit",
                  maxWidth: "calc(100% - 200px)",
                  maxHeight: "46px",
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >"{keyword}</h2>
              <h2>" 검색 결과</h2>
            </div>

            <p>{articleList.length}개의 기사를 찾았습니다.</p>
          </div>
          {/* 카테고리 필터링 */}
          <CategoryGroup categoryStates={categories} onSelect={handleSelect} />
          {/* 결과 리스트 */}
          {isResult ? (
            <div
              style={{
                display: 'flex',
                gap: "40px",
                flexWrap: "wrap",
              }}
            >
              {filteredArticles.map((article) => (
                <ArticleCard key={article.articleId} {...article} />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                margin: "auto",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ErrorIcon style={{ marginTop: "100px", width: "125px", height: "125px", fill: "var(--color-neutral-light-500)" }} />
              <p>검색어의 철자가 정확한지 다시 한 번 확인해 주세요.</p>
            </div>
          )}
        </div>
      </div>
    </Suspense >
  );
};

export default SearchPage;