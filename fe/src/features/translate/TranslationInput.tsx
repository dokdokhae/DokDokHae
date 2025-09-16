import React from 'react';

export interface TranslationInputProps {
  value: string;
  placeholder: string;
  maxCharCount: number;
  onChange: (text: string) => void;
}

export const TranslationInput: React.FC<TranslationInputProps> = ({
  value,
  placeholder,
  maxCharCount,
  onChange,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= maxCharCount) {
      onChange(newValue);
    }
  };

  const currentCharCount = value.length;

  return (
    <div className="tc-input-container">
      <textarea
        className="tc-input"
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
        maxLength={maxCharCount}
        rows={3}
      />
      <div className="tc-input-counter">{currentCharCount}/{maxCharCount}</div>
    </div>
  );
};
