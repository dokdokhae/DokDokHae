import "./category.css";

export interface CategoryProps {
    /** 카테고리 항목 */
    item: string;
    /** 상태 */
    state: "activated" | "deactivated" | "selected";
    onSelect?: () => void;

}

export const Category = ({ item, state, onSelect }: CategoryProps) => {

    return (
        <button
            className={`category-btn ${state}`}
            onClick={state !== "deactivated" && onSelect ? () => onSelect() : undefined}
            disabled={state === "deactivated"}
        >
            {item}
        </button>
    )
}