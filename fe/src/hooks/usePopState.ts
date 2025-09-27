import { useEffect } from 'react';

type ConfirmFn = () => boolean | Promise<boolean>;

export interface UsePopStateOptions {
  /** 사용자 정의 확인 다이얼로그. true 반환 시 실제 뒤로가기 수행 */
  confirm?: ConfirmFn;
  /** 확인 선택 시 후처리 */
  onConfirmed?: () => void;
  /** 취소 선택 시 후처리 */
  onCancelled?: () => void;
  /** 작성화면이 아닐 때 뒤로가기에 반응해야 하는 경우 */
  onNonFormPop?: () => void;
  /** 기본 confirm을 사용할 때 메시지 */
  message?: string;
}

/**
 * 작성 화면에서 뒤로가기(popstate)를 인터셉트하여 확정 시에만 실제 뒤로가기를 수행하는 훅
 * - 기본 confirm UI를 쓰거나, 사용자 confirm 함수를 주입할 수 있습니다.
 * - 동작 원리: 마운트 시 더미 state를 한 번 푸시하고, popstate 발생 시 즉시 복구(pushState)
 *   후 사용자에게 확인을 받고, 확인 시 이벤트 리스너를 해제한 뒤 history.go(-2)로 실제 이탈합니다.
 */
export const usePopState = (isFormPage: boolean, options?: UsePopStateOptions) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const { confirm, onConfirmed, onCancelled, onNonFormPop, message } = options || {};

    const askConfirm = async (): Promise<boolean> => {
      if (confirm) return await Promise.resolve(confirm());
      return window.confirm(message || '변경된 사항이 있습니다. 페이지에서 나가시겠습니까?');
    };

    // 작성 화면일 때 현재 상태 저장(가드용 더미 state)
    if (isFormPage) {
      window.history.pushState(null, '', window.location.href);
    }

    const handlePopState = async () => {
      if (!isFormPage) {
        onNonFormPop?.();
        return;
      }

      // 즉시 현재 페이지 상태 복구 (뒤로가기를 일단 무효화)
      window.history.pushState(null, '', window.location.href);

      const shouldLeave = await askConfirm();
      if (shouldLeave) {
        onConfirmed?.();
        // 리스너 해제 후 실제 뒤로가기. 직전에 pushState를 했으므로 -2로 이동
        window.removeEventListener('popstate', handlePopState as EventListener);
        window.history.go(-2);
      } else {
        onCancelled?.();
      }
    };

    window.addEventListener('popstate', handlePopState as EventListener);
    return () => window.removeEventListener('popstate', handlePopState as EventListener);
  }, [isFormPage, options]);
};

export default usePopState;


