import { Category } from "./Category";
import FilterIcon from "../../assets/icons/filter_alt_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react"

import "./categoryGroup.css";
import type { CategoryProps } from "./Category";

export interface CategoryGroupProps {
  categoryStates: CategoryProps[];
  onSelect: (item: string) => void;
}

export const CategoryGroup = ({
  categoryStates,
  onSelect
}: CategoryGroupProps) => {

  return (
    <div className="category-group-container">
      <div className="category-group-title">
        <FilterIcon />
        <h6>Category</h6>
      </div>
      <div className="category-group-list">
        {categoryStates.map((category, index) => (
          <Category
            key={index}
            item={category.item}
            state={category.state}
            onSelect={() => onSelect(category.item)}
          />
        ))}
      </div>
    </div>
  )
} 