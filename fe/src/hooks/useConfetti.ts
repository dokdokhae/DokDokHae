import { useState, useCallback } from 'react';

export interface UseConfettiOptions {
  /** 중력 (기본: 0.3, 높을수록 빠르게 떨어짐) */
  gravity?: number;
  /** 폭죽 완료 후 콜백 */
  onComplete?: () => void;
}

export interface UseConfettiReturn {
  /** 폭죽 효과가 활성화되어 있는지 여부 */
  isActive: boolean;
  /** 폭죽 효과를 시작하는 함수 */
  trigger: () => void;
  /** 폭죽 효과를 수동으로 중단하는 함수 */
  stop: () => void;
}

export const useConfetti = (options: UseConfettiOptions = {}): UseConfettiReturn => {
  const { gravity = 0.3, onComplete } = options;
  const [isActive, setIsActive] = useState(false);

  const trigger = useCallback(() => {
    setIsActive(true);
    
    // 폭죽이 자연스럽게 떨어질 시간 계산
    const fallTime = Math.max(2000, 4000 / gravity);
    
    setTimeout(() => {
      setIsActive(false);
      onComplete?.();
    }, fallTime);
  }, [gravity, onComplete]);

  const stop = useCallback(() => {
    setIsActive(false);
  }, []);

  return {
    isActive,
    trigger,
    stop,
  };
};

export default useConfetti;
