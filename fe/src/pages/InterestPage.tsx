import React, { useEffect, useState } from 'react';
import { InterestLayout } from '../features/interests/InterestLayout';
import { Button } from '../components/common/Button';
import { getTestInit } from '../services/api/me';
import Swal from 'sweetalert2';

export const InterestPage: React.FC = () => {
  const [selectedCount, setSelectedCount] = useState(0);
  const totalInterests = 8;

  useEffect(() => {
    const fetchData = async () => {
      const testInit = await getTestInit();
      if (testInit) {
        Swal.fire('이미 회원가입을 완료하셨습니다.');
        window.location.href = '/recommend';
      }
    };
    fetchData();
  }, []);

  const handleInterestChange = (selectedInterests: string[]) => {
    setSelectedCount(selectedInterests.length);
    try {
      localStorage.setItem('selectedCategories', JSON.stringify(selectedInterests));
    } catch (_) {}
  };

  const canProceed = selectedCount >= 1;

  const handleNext = () => {
    if (canProceed) {
      window.location.href = '/level-test';
    }
  };

  return (
    <div style={{
      minHeight: '90vh',
      backgroundColor: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: window.innerWidth <= 768 ? '20px 16px' : window.innerWidth <= 480 ? '16px 12px' : '40px 20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1280px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px'
      }}>
        {/* 헤더 섹션 */}
        <div style={{
          textAlign: 'center',
          marginBottom: '8px'
        }}>
          <h1 style={{
            fontSize: window.innerWidth <= 768 ? '24px' : window.innerWidth <= 480 ? '20px' : '32px',
            fontWeight: 700,
            color: '#1a1a1a',
            margin: '0 0 12px 0',
            lineHeight: 1.3
          }}>
            읽고 싶은 주제를 골라주세요
          </h1>
          <p style={{
            fontSize: window.innerWidth <= 768 ? '14px' : window.innerWidth <= 480 ? '13px' : '16px',
            fontWeight: 400,
            color: '#666666',
            margin: 0,
            lineHeight: 1.5
          }}>
            선택하신 주제들로 뉴스를 추천해드립니다.
          </p>
        </div>

        {/* 선택 상태 표시 */}
        <div style={{
          textAlign: 'center'
        }}>
          <span style={{
            fontSize: '14px',
            color: 'var(--color-neutral-dark-500)',
            border: '1px solid var(--color-neutral-light-500)',
            borderRadius: '4px',
            padding: '1px 12px'
          }}>
            최소 1개 이상 선택해주세요 ({selectedCount}/{totalInterests})
          </span>
        </div>

        {/* 관심사 버튼들 */}
        <div style={{
          width: '100%',
          margin: '16px 0'
        }}>
          <InterestLayout onInterestChange={handleInterestChange} />
        </div>

        {/* 다음 버튼 */}
        <div style={{
          marginTop: '16px'
        }}>
          <Button
            label="다음"
            size="medium"
            primary={canProceed}
            nonactive={!canProceed}
            onClick={handleNext}
          />
        </div>
      </div>
    </div>
  );
};
