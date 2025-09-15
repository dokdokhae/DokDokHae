import React from 'react';
import './ProgressBar.css';

export interface ProgressBarProps {
  /** 0~100 사이의 진행률(%) */
  value: number;
  /** 좌측 상단 라벨 (예: "진행률", "저장 용량") */
  topLeftLabel?: React.ReactNode;
  /** 우측 상단 라벨 (예: "1/10", "16GB 중 3.67GB 채워짐") */
  topRightLabel?: React.ReactNode;
  /** 하단 중앙 라벨 (예: 보조 설명문) */
  bottomCenterLabel?: React.ReactNode;
  /** 바 높이(px). 기본 8 */
  height?: number;
  /** 둥근 모서리 여부 */
  rounded?: boolean;
  /** 색상 모드: 기본(primary) | 보조(secondary) */
  tone?: 'primary' | 'secondary';
  /** 전체 너비(스타일 오버라이드) */
  width?: string | number;
  /** 호환: 기존 label을 넘기면 우측 상단 라벨로 표시 */
  label?: string;
}

/** 페이지 상단 진행률 표시 바 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  topLeftLabel,
  topRightLabel,
  bottomCenterLabel,
  height = 8,
  rounded = true,
  tone = 'primary',
  width = '100%',
  label, // backward compatibility -> right top label
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  const rightLabel = topRightLabel ?? label;

  return (
    <div className={[
      'pb-root',
    ].join(' ')} style={{ width }}>
      {(topLeftLabel || rightLabel) && (
        <div className="pb-header">
          <div className="pb-top-left">{topLeftLabel}</div>
          <div className="pb-top-right">{rightLabel}</div>
        </div>
      )}
      <div
        className={[
          'pb-container',
          rounded ? 'pb-rounded' : '',
          tone === 'secondary' ? 'pb-secondary' : 'pb-primary',
        ].join(' ')}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label={`진행률 ${Math.round(clamped)}%`}
        style={{ height }}
      >
        <div className="pb-track">
          <div className="pb-fill" style={{ width: `${clamped}%` }} />
        </div>
      </div>
      {bottomCenterLabel && <div className="pb-bottom-center">{bottomCenterLabel}</div>}
    </div>
  );
};

export default ProgressBar;


