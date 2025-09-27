import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import './header.css';
import SearchIcon from "../../assets/icons/search_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import MenuIcon from "../../assets/icons/menu_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import { logout } from "../../services/api/auth";

export interface HeaderProps {
}

export const Header = ({ }: HeaderProps) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [keyword, setKeyword] = useState<string>("");
  const [isHamburgerOpen, setIsHamburgerOpen] = useState<boolean>(false);


  const handleNavigate = (targetPage: string) => {
    setIsHamburgerOpen(false);
    // targetPage (마이페이지 / 메인페이지) 이동
    console.log(`Navigate to ${targetPage}`);
    navigate(`/${targetPage}`);
  };

  const handleLogout = () => {
    setIsHamburgerOpen(false);
    // 로그아웃 처리
    logout();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (keyword.trim()) {
      const searchKeyword: string = keyword.trim();
      setKeyword("");
      navigate(`/search?keyword=${encodeURIComponent(searchKeyword)}`);
      inputRef.current?.blur(); // ⬅️ 입력창 포커스 해제
    }
  };

  const handleHamburger = () => {
    setIsHamburgerOpen((prev) => !prev);
  }

  return (
    <header>
      <div className="header">
        <div className="header-logo" onClick={() => handleNavigate('recommend')}>
          <img src="/favicon.png" alt="logo" />
          <h3>독독해</h3>
        </div>
        <div className="wide-content">

          <form className="header-search" onSubmit={handleSubmit}>
            <label htmlFor="header-search-input" className="header-search-label">
              <SearchIcon className="header-search-icon" />
            </label>
            <input
              ref={inputRef}
              id="header-search-input"
              className="header-search-input p1"
              type="text"
              value={keyword}
              placeholder="Search"
              onChange={(e) => setKeyword(e.target.value)}
            />
          </form>
          <div className="header-buttons">
            <button className="header-buttons-item" onClick={() => handleNavigate('mypage')}>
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
      <div className={`header-hamburger ${isHamburgerOpen ? "open" : ""}`}>
        <button className="header-buttons-item" onClick={() => handleNavigate('mypage')}>
          <span className="p1">MyPage</span>
        </button>
        <button className="header-buttons-item" onClick={handleLogout}>
          <span className="p1">Logout</span>
        </button>
        <form className="header-hamburger-search" onSubmit={handleSubmit}>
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
          />
        </form>
      </div>
    </header>
  )
};
