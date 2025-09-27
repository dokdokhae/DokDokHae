import React, { useEffect, useState } from 'react';
import { handleSocialLoginCallback } from '../services/api/auth';
import logoError from '../assets/images/logo_error.png';
import { getTestInit } from '../services/api/me';

const SocialCallbackPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const processCallback = async () => {
    try {
      setLoading(true);
      setError(null);
      await handleSocialLoginCallback();


      const testInit = await getTestInit();
      if (!testInit) {
        window.location.href = '/interest';
      } else {
        window.location.href = '/recommend';
      }

      // setLoading(false);

    } catch (err) {
      console.error('소셜 로그인 콜백 처리 실패:', err);
      setError(err instanceof Error ? err.message : '로그인 처리 중 오류가 발생했습니다.');
      setLoading(false);
    }
  };

  useEffect(() => {
    processCallback();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#fff8e1'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '32px',
          borderRadius: '16px',
          background: 'white',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
        }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: '#ffd54f',
            position: 'relative',
            marginBottom: 16
          }}>
            <div style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#000',
              position: 'absolute',
              top: 8,
              right: 8
            }} />
          </div>
          <div style={{ fontWeight: 600 }}>로그인 처리 중...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(180deg, #fff8e1 0%, #ffffff 40%)',
        padding: '16px'
      }}>
        <div style={{
          width: '100%',
          maxWidth: 520,
          background: 'white',
          borderRadius: 20,
          boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
          padding: '32px 28px',
          textAlign: 'center'
        }}>
          <img
            src={logoError}
            alt="로그인 오류"
            style={{ width: 96, height: 96, marginBottom: 16 }}
          />
          <h1 style={{
            margin: 0,
            fontSize: 24,
            lineHeight: 1.3,
            fontWeight: 800,
            color: '#212121'
          }}>
            로그인에 실패했어요
          </h1>
          <p style={{
            margin: '12px 0 0',
            fontSize: 14,
            color: '#616161'
          }}>
            잠시 후 다시 시도해 주세요. 문제가 계속된다면 다른 로그인 방법을 이용해 주세요.
          </p>
          {error && (
            <div style={{
              marginTop: 16,
              background: '#fff3cd',
              color: '#8a6d3b',
              border: '1px solid #ffeeba',
              borderRadius: 12,
              padding: '10px 12px',
              textAlign: 'left',
              fontSize: 12
            }}>
              세부 정보: {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 20, justifyContent: 'center' }}>
            <button
              onClick={processCallback}
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: 'none',
                background: '#ffd54f',
                color: '#1a1a1a',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
              }}
            >
              다시 시도
            </button>
            <button
              onClick={() => (window.location.href = '/')}
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: '1px solid #e0e0e0',
                background: 'white',
                color: '#424242',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              홈으로 이동
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default SocialCallbackPage;
