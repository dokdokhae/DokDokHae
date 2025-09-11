// import React from 'react';

import { Button } from '../common/Button';
import './header.css';

export interface HeaderProps {
  onMypage?: () => void;
  onLogout?: () => void;
}

export const Header = ({ onMypage, onLogout }: HeaderProps) => (
  <header>
    <div className="storybook-header">
      <div className="header-logo">
        <img src="/favicon.png" alt="logo" />
        <h3>독독해</h3>
      </div>
      {/* 검색창 */}
      <div>
        <button onClick={onMypage} >
          <span className="p1">MyPage</span>
        </button>
        <button onClick={onLogout} >
          <span className="p1">Logout</span>
        </button>
      </div>
    </div>
  </header>
);
