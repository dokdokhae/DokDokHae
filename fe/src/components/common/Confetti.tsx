import React, { useEffect, useState } from 'react';
import ReactConfetti from 'react-confetti';

export interface ConfettiProps {
  /** 폭죽 효과를 보여줄지 여부 */
  show: boolean;
  /** 폭죽 효과가 끝난 후 콜백 */
  onComplete?: () => void;
  /** 폭죽 색상들 */
  colors?: string[];
  /** 폭죽 개수 (기본: 200) */
  numberOfPieces?: number;
  /** 중력 (기본: 0.3, 높을수록 빠르게 떨어짐) */
  gravity?: number;
}

/** 
 * 특정 이벤트 완료 시 폭죽 효과를 보여주는 컴포넌트
 * 시험 완료, 세팅 완료, 경험치 획득 등의 순간에 사용
 */
export const Confetti: React.FC<ConfettiProps> = ({
  show,
  onComplete,
  colors = [
    '#f43f5e', // rose-500
    '#ef4444', // red-500
    '#f97316', // orange-500
    '#f59e0b', // amber-500
    '#eab308', // yellow-500
    '#84cc16', // lime-500
    '#22c55e', // green-500
    '#10b981', // emerald-500
    '#06b6d4', // cyan-500
    '#3b82f6', // blue-500
    '#6366f1', // indigo-500
    '#8b5cf6', // violet-500
    '#a855f7', // purple-500
    '#ec4899', // pink-500
  ],
  numberOfPieces = 200,
  gravity = 0.3, // 기본값보다 높게 설정 (빠르게 떨어짐)
}) => {
  const [isActive, setIsActive] = useState(false);
  const [windowDimension, setWindowDimension] = useState({
    width: 0,
    height: 0,
  });

  // 윈도우 크기 감지
  useEffect(() => {
    const updateWindowDimension = () => {
      setWindowDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateWindowDimension();
    window.addEventListener('resize', updateWindowDimension);

    return () => {
      window.removeEventListener('resize', updateWindowDimension);
    };
  }, []);

  // show prop이 true가 되면 폭죽 효과 시작
  useEffect(() => {
    if (show) {
      setIsActive(true);
      
      // 폭죽이 자연스럽게 떨어질 시간 계산 (중력에 따라 달라짐)
      // gravity가 높을수록 빠르게 떨어지므로 더 짧은 시간 설정
      const fallTime = Math.max(2000, 4000 / gravity); // 최소 2초, 중력에 반비례
      
      const timer = setTimeout(() => {
        setIsActive(false);
        onComplete?.();
      }, fallTime);

      return () => clearTimeout(timer);
    }
  }, [show, gravity, onComplete]);

  // 폭죽이 활성화되지 않았으면 렌더링하지 않음
  if (!isActive) {
    return null;
  }

  return (
    <ReactConfetti
      width={windowDimension.width}
      height={windowDimension.height}
      numberOfPieces={numberOfPieces}
      colors={colors}
      gravity={gravity} // 중력 설정
      recycle={false} // 한 번만 실행
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999, // 최상단에 표시
        pointerEvents: 'none', // 클릭 이벤트 방해하지 않음
      }}
    />
  );
};

export default Confetti;
