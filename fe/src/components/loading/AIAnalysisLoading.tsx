import React from 'react';

const AIAnalysisLoading: React.FC = () => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  
  const steps = [
    '번역 내용을 분석하고 있습니다',
    'AI가 문법과 어휘를 검토하고 있습니다', 
    '맞춤형 피드백을 생성하고 있습니다',
    '채점 결과를 준비하고 있습니다'
  ];

  React.useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + Math.random() * 15 + 5;
      });
    }, 300);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '24px',
      background: 'linear-gradient(135deg, var(--color-secondary-100) 0%, var(--color-primary-100) 100%)'
    }}>
      <style>{`
        .ai-brain {
          width: 120px;
          height: 120px;
          margin-bottom: 32px;
          position: relative;
        }
        
        .brain-core {
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, var(--color-primary-800), var(--color-secondary-800));
          border-radius: 50%;
          position: relative;
          animation: brainPulse 2s ease-in-out infinite;
        }
        
        .brain-wave {
          position: absolute;
          border: 2px solid var(--color-primary-600);
          border-radius: 50%;
          animation: brainWave 3s linear infinite;
        }
        
        .brain-wave:nth-child(1) {
          top: -10px; left: -10px; right: -10px; bottom: -10px;
          animation-delay: 0s;
        }
        
        .brain-wave:nth-child(2) {
          top: -20px; left: -20px; right: -20px; bottom: -20px;
          animation-delay: 1s;
        }
        
        .brain-wave:nth-child(3) {
          top: -30px; left: -30px; right: -30px; bottom: -30px;
          animation-delay: 2s;
        }
        
        @keyframes brainPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        
        @keyframes brainWave {
          0% { opacity: 1; transform: scale(0.8); }
          100% { opacity: 0; transform: scale(1.2); }
        }
        
        .progress-bar {
          width: 300px;
          height: 8px;
          background: var(--color-neutral-light-400);
          border-radius: 4px;
          overflow: hidden;
          margin: 24px 0;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--color-primary-700), var(--color-secondary-700));
          border-radius: 4px;
          transition: width 0.3s ease;
        }
        
        .step-text {
          transition: opacity 0.3s ease;
        }
      `}</style>
      
      <div className="ai-brain">
        <div className="brain-core">
          <div className="brain-wave"></div>
          <div className="brain-wave"></div>
          <div className="brain-wave"></div>
        </div>
      </div>
      
      <h2 className="h2" style={{ 
        color: 'var(--color-neutral-dark-800)', 
        marginBottom: 16,
        textAlign: 'center'
      }}>
        AI가 채점하고 있습니다
      </h2>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      
      <p className="p1 step-text" style={{ 
        color: 'var(--color-neutral-dark-600)',
        textAlign: 'center',
        maxWidth: 400,
        minHeight: 24
      }}>
        {steps[currentStep]}
      </p>
      
      <div style={{ 
        display: 'flex', 
        gap: 8, 
        marginTop: 20,
        opacity: 0.7
      }}>
        <div style={{ 
          width: 8, 
          height: 8, 
          background: 'var(--color-primary-600)', 
          borderRadius: '50%',
          animation: 'loadingBounce 1.4s ease-in-out infinite both'
        }} />
        <div style={{ 
          width: 8, 
          height: 8, 
          background: 'var(--color-primary-600)', 
          borderRadius: '50%',
          animation: 'loadingBounce 1.4s ease-in-out infinite both',
          animationDelay: '0.16s'
        }} />
        <div style={{ 
          width: 8, 
          height: 8, 
          background: 'var(--color-primary-600)', 
          borderRadius: '50%',
          animation: 'loadingBounce 1.4s ease-in-out infinite both',
          animationDelay: '0.32s'
        }} />
      </div>
    </div>
  );
};

export default AIAnalysisLoading;
