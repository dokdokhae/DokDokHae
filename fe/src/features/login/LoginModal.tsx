import React from 'react';
import './LoginModeal.css';
import { Button } from '../../components/common/Button';
import GoogleIcon from '../../assets/images/google-logo.svg?react';
import NaverIcon from '../../assets/images/logo_naver_20.svg?react';
import KakaoIcon from '../../assets/images/logo_kakao_20.svg?react';
import CloseIcon from '../../assets/icons/close_small_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleKakaoLogin = () => {
    // 카카오 로그인 로직
    console.log('카카오 로그인');
  };

  const handleNaverLogin = () => {
    // 네이버 로그인 로직
    console.log('네이버 로그인');
  };

  const handleGoogleLogin = () => {
    // 구글 로그인 로직
    console.log('구글 로그인');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose} aria-label="close">
          <CloseIcon />
        </button>
        <div className="modal-header">
          <img src="/src/assets/images/logo.png" alt="logo" style={{ width: '70%' }}/>
        </div>
        
        <div className="modal-body">
          
          <div className="social-login-buttons">
            <Button onClick={handleGoogleLogin} size="large" style={{ backgroundColor: "var(--color-neutral-light-100)", border:"1px solid var(--color-neutral-light-500)", borderRadius: "6px", boxShadow: "0 1px 1px rgba(0, 0, 0, 0.1)"}}>
              <GoogleIcon />
              <span className="h5" style={{ marginLeft: '20px', fontWeight: '800' }}>구글로 로그인</span>
            </Button>

            <Button onClick={handleKakaoLogin} size="large" style={{ backgroundColor: "var(--color-neutral-light-100)", border:"1px solid var(--color-neutral-light-500)", borderRadius: "6px", boxShadow: "0 1px 1px rgba(0, 0, 0, 0.1)"}}>
              <KakaoIcon />
              <span className="h5"style={{ marginLeft: '20px', fontWeight: '800' }}>카카오로 로그인</span>
            </Button>
            
            <Button onClick={handleNaverLogin} size="large" style={{ backgroundColor: "var(--color-neutral-light-100)", border:"1px solid var(--color-neutral-light-500)", borderRadius: "6px", marginBottom: "70px", boxShadow: "0 1px 1px rgba(0, 0, 0, 0.1)"}}>
              <NaverIcon />
              <span className="h5" style={{ marginLeft: '20px', fontWeight: '800' }}>네이버로 로그인</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
