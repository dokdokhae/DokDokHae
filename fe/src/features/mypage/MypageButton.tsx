import "./mypageButton.css";
import FavoriteFilled from "../../assets/icons/favorite_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import NewsIcon from "../../assets/icons/newsmode_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import BookMarkIcon from "../../assets/icons/bookmark_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";
import PauseIcon from "../../assets/icons/pause_24dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg?react";


const buttonConfig = {
  likes: {
    title: "좋아요한 기사",
    description: "좋아요한 기사를 모아 보세요",
    Icon: FavoriteFilled,
    fill: "var(--color-error-900)"
  },
  vocabulary: {
    title: "단어장",
    description: "저장한 단어를 확인해 보세요",
    Icon: BookMarkIcon,
    fill: "var(--color-primary-900)"
  },
  history: {
    title: "읽은 기사",
    description: "지금까지 읽은 뉴스들만 모아 보세요",
    Icon: NewsIcon,
    fill: "var(--color-secondary-900)"
  },
  saves: {
    title: "읽고 있는 기사",
    description: "읽고 있는 기사들을 모아 보세요",
    Icon: PauseIcon,
    fill: "black"
  },
} as const;

interface MyButtonProps {
  type: keyof typeof buttonConfig;
  onClick?: () => void;
}

export const MypageButton = ({ type, onClick }: MyButtonProps) => {
  const { title, description, Icon, fill } = buttonConfig[type];

  return (
    <div className="button-container" onClick={onClick}>
      <div className="content">
        <Icon fill={fill} />
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
};