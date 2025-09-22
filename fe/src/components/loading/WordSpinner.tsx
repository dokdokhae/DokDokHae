import React from 'react';

interface WordSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'neutral';
}

const WordSpinner: React.FC<WordSpinnerProps> = ({ 
  size = 'medium', 
  color = 'primary' 
}) => {
  const sizeMap = {
    small: { spinner: 20, border: 2 },
    medium: { spinner: 32, border: 3 },
    large: { spinner: 48, border: 4 }
  };

  const colorMap = {
    primary: {
      bg: 'var(--color-primary-300)',
      active: 'var(--color-primary-800)'
    },
    secondary: {
      bg: 'var(--color-secondary-300)', 
      active: 'var(--color-secondary-800)'
    },
    neutral: {
      bg: 'var(--color-neutral-light-500)',
      active: 'var(--color-neutral-dark-600)'
    }
  };

  const { spinner: spinnerSize, border: borderSize } = sizeMap[size];
  const { bg, active } = colorMap[color];

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 4
    }}>
      <style>{`
        .word-spinner {
          border: ${borderSize}px solid ${bg};
          border-top: ${borderSize}px solid ${active};
          border-radius: 50%;
          animation: wordSpinner 1s linear infinite;
        }
        
        @keyframes wordSpinner {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .pulse-dots {
          display: flex;
          gap: 3px;
          align-items: center;
        }
        
        .pulse-dot {
          width: 4px;
          height: 4px;
          background: ${active};
          border-radius: 50%;
          animation: pulseDot 1.4s ease-in-out infinite both;
        }
        
        .pulse-dot:nth-child(1) { animation-delay: -0.32s; }
        .pulse-dot:nth-child(2) { animation-delay: -0.16s; }
        .pulse-dot:nth-child(3) { animation-delay: 0s; }
        
        @keyframes pulseDot {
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
      
      <div 
        className="word-spinner" 
        style={{ 
          width: spinnerSize, 
          height: spinnerSize 
        }} 
      />
    </div>
  );
};

export const WordLoadingDots: React.FC<{ color?: 'primary' | 'secondary' | 'neutral' }> = ({ 
  color = 'primary' 
}) => {
  const colorMap = {
    primary: 'var(--color-primary-800)',
    secondary: 'var(--color-secondary-800)', 
    neutral: 'var(--color-neutral-dark-600)'
  };

  return (
    <div className="pulse-dots">
      <style>{`
        .pulse-dots {
          display: flex;
          gap: 3px;
          align-items: center;
        }
        
        .pulse-dot {
          width: 4px;
          height: 4px;
          background: ${colorMap[color]};
          border-radius: 50%;
          animation: pulseDot 1.4s ease-in-out infinite both;
        }
        
        .pulse-dot:nth-child(1) { animation-delay: -0.32s; }
        .pulse-dot:nth-child(2) { animation-delay: -0.16s; }
        .pulse-dot:nth-child(3) { animation-delay: 0s; }
        
        @keyframes pulseDot {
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
      <span className="pulse-dot"></span>
      <span className="pulse-dot"></span>
      <span className="pulse-dot"></span>
    </div>
  );
};

export default WordSpinner;
