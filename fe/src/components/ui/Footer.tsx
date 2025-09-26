import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container" style={{display: "flex", flexDirection: "row", alignItems: "center", gap: 12}}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginLeft: 50}}>
        <img src="/favicon.png" alt="logo" style={{width: 48, height: 48, marginRight: 12, opacity: 0.9}}/>
        <div className="brand">독독해</div>
        </div>

        <div className="infoGrid">
          <div className ="label"></div>
          <div className="value">
            서울특별시 강남구 테헤란로 212 (역삼동) 멀티캠퍼스 역삼
          </div>

          <div className ="label"></div>
          <a className="value" href="https://lab.ssafy.com/s13-bigdata-recom-sub1/S13P21A104" target="_blank" rel="noopener noreferrer">A104 Korean Dokhae Hunters</a>

          <div className ="label"></div>
          <div className="value">&copy; SSAFY</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
