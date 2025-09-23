import React from 'react';

const NewsLoadingPage: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '24px',
      background: 'var(--color-neutral-light-200)'
    }}>
      <style>{`
        .news-loading-spinner {
          width: 60px;
          height: 60px;
          border: 4px solid var(--color-primary-300);
          border-top: 4px solid var(--color-primary-800);
          border-radius: 50%;
          animation: newsSpinner 1s linear infinite;
        }
        
        @keyframes newsSpinner {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .loading-dots {
          display: inline-flex;
          gap: 4px;
        }
        
        .loading-dot {
          width: 8px;
          height: 8px;
          background: var(--color-primary-700);
          border-radius: 50%;
          animation: loadingBounce 1.4s ease-in-out infinite both;
        }
        
        .loading-dot:nth-child(1) { animation-delay: -0.32s; }
        .loading-dot:nth-child(2) { animation-delay: -0.16s; }
        .loading-dot:nth-child(3) { animation-delay: 0s; }
        
        @keyframes loadingBounce {
          0%, 80%, 100% { 
            transform: scale(0);
            opacity: 0.5;
          } 
          40% { 
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
      
      <div className="news-loading-spinner" style={{ marginBottom: 32 }} />
      
      <h2 className="h2" style={{ 
        color: 'var(--color-neutral-dark-800)', 
        marginBottom: 16,
        textAlign: 'center'
      }}>
        뉴스를 불러오고 있습니다
        <span className="loading-dots">
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
        </span>
      </h2>
      
      <p className="p1" style={{ 
        color: 'var(--color-neutral-dark-600)',
        textAlign: 'center',
        maxWidth: 400
      }}>
        최신 뉴스와 함께 학습 콘텐츠를 준비하고 있어요
      </p>
    </div>
  );
};

export default NewsLoadingPage;
