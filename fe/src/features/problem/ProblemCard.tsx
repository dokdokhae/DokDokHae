import React from 'react';
import './ProblemCard.css';

export interface ProblemCardProps {
  /** 문제 번호 (1~10) */
  questionNumber: number;
  /** 문제 지문 */
  prompt: string;
  /** 보기 4개 (문자열) */
  options: [string, string, string, string];
  /** 선택된 보기 인덱스 (0~3), 미선택은 -1 또는 undefined */
  selectedOptionIndex?: number;
  /** 선택 변경 콜백 */
  onChange?: (index: number) => void;
  /** 비활성화 */
  disabled?: boolean;
}

/** 객관식 4지선다 문제 카드 */
export const ProblemCard: React.FC<ProblemCardProps> = ({
  questionNumber,
  prompt,
  options,
  selectedOptionIndex = -1,
  onChange,
  disabled = false,
}) => {
  const name = `problem-${questionNumber}`;

  return (
    <div className="pc-card">
      <div className="pc-header">
        <span className="pc-title">문제 {questionNumber}</span>
      </div>

      <p className="pc-prompt">{prompt}</p>

      <div className="pc-options">
        {options.map((opt, idx) => {
          const id = `${name}-option-${idx}`;
          const checked = selectedOptionIndex === idx;
          return (
            <label key={id} className={`pc-option ${checked ? 'is-selected' : ''}`} htmlFor={id}>
              <input
                id={id}
                type="radio"
                name={name}
                value={idx}
                checked={checked}
                onChange={() => onChange?.(idx)}
                disabled={disabled}
              />
              <span className="pc-radio" aria-hidden="true" />
              <span className="pc-option-text">{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default ProblemCard;


