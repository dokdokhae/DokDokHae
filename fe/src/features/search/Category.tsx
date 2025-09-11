import "./category.css";

export interface CategoryProps {
    /** 카테고리 항목 */
    item: string;
    /** 상태 */
    state: "activated" | "deactivated" | "selected";
    /** click handler */
    onClick?: () => void;
}

export const Category = ({ item, state = "activated", onClick }: CategoryProps) => {

    return (
        <button
            className={`category-btn ${state}`}
            onClick={state !== "deactivated" ? onClick : undefined}
            disabled={state === "deactivated"}

        >
           {item}
        </button>
    )
}