import { Category } from "./Category";

import "./categoryGroup.css";
import type { CategoryProps } from "./Category";

export interface CategoryGroupProps {
  title: string;
  categories: CategoryProps[]; // 카테고리 목록
}

export const CategoryGroup = ({
  title,
  categories = [
    { item: "Politics", state: "activated" },
    { item: "Business", state: "activated" },
    { item: "Science & Tech", state: "activated" },
    { item: "Culture", state: "activated" },
    { item: "Sports", state: "activated" },
    { item: "Lifestyle", state: "activated" },
    { item: "Society", state: "activated" },
    { item: "Opinion", state: "activated" },
  ]
}: CategoryGroupProps) => {
  return (
    <div className="category-group-container">
      <div className="category-group-title">
        {/* filtering 아이콘 들어갈 곳 */}
        <h6>{title}</h6>
      </div>
      <div className="category-group-list">
        {categories.map((category, index) => (
          <Category
            key={index}
            item={category.item}
            state={category.state}
          />
        ))}
      </div>
    </div>
  )
}