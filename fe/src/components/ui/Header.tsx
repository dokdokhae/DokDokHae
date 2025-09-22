import { useState } from "react";
import './header.css';
import SearchIcon from "../../assets/icons/search_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import MenuIcon from "../../assets/icons/menu_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import { logout } from "../../services/api/auth";

export interface HeaderProps {
}

export const Header = ({ }: HeaderProps) => {
  const [keyword, setKeyword] = useState<string>("");
  const [isHamburgerOpen, setIsHamburgerOpen] = useState<boolean>(false);

  const onClick = (targetPage: string) => {
    // targetPage (마이페이지 / 메인페이지 / 로그아웃) 이동
    console.log(`Navigate to ${targetPage}`);
  };

  const handleLogout = () => {
    // 로그아웃 처리
    logout();
  };

  const handleSearch = () => {
    if (!keyword.trim()) return;
    console.log("검색 요청:", keyword);
    // 👉 이 부분에서 API 요청 or 라우터 이동 처리
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleHamburger = () => {
    setIsHamburgerOpen((prev)=>!prev);
  }

  return (
    <header>
      <div className="header">
        <div className="header-logo" onClick={() => onClick('mainPage')}>
          <img src="/favicon.png" alt="logo" />
          <h3>독독해</h3>
        </div>
        <div className="wide-content">

          <div className="header-search">
            <label htmlFor="header-search-input" className="header-search-label">
              <SearchIcon className="header-search-icon" />
            </label>
            <input
              id="header-search-input"
              className="header-search-input p1"
              type="text"
              value={keyword}
              placeholder="Search"
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="header-buttons">
            <button className="header-buttons-item" onClick={() => onClick('mypage')}>
              <span className="p1">MyPage</span>
            </button>
            <button className="header-buttons-item" onClick={handleLogout}>
              <span className="p1">Logout</span>
            </button>
          </div>
        </div>
        <button className="hamburger-button" onClick={handleHamburger}>
          <MenuIcon className="hamburger-icon" />
        </button>
      </div>
      <div className={`header-hamburger ${isHamburgerOpen? "open": ""}`}>
        <button className="header-buttons-item" onClick={() => onClick('mypage')}>
          <span className="p1">MyPage</span>
        </button>
        <button className="header-buttons-item" onClick={handleLogout}>
          <span className="p1">Logout</span>
        </button>
        <div className="header-hamburger-search">
          <label htmlFor="header-search-input" className="header-search-label">
            <SearchIcon className="header-search-icon" />
          </label>
          <input
            id="header-search-input"
            className="header-search-input p1"
            type="text"
            value={keyword}
            placeholder="Search"
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </div>
    </header>
  )
};
