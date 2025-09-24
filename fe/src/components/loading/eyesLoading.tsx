import React from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { evaluateArticle } from '../../services/api/article';

type Submission = { sentenceId: number; userTranslation: string };

const EyesLoading: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { articleId } = useParams();

  const [phase, setPhase] = React.useState<'submitted' | 'exercise'>('submitted');
  const [blink, setBlink] = React.useState(5);
  const [pattern, setPattern] = React.useState<'vertical' | 'horizontal' | 'infinity'>('vertical');
  const [currentStep, setCurrentStep] = React.useState(0);
  const [progress, setProgress] = React.useState(0);

  const steps = [
    '제출이 완료되었습니다',
    '채점이 진행되는 동안 눈 건강을 챙겨보세요',
    'AI가 채점 중입니다...'
  ];

  // 뒤로가기 방지
  React.useEffect(() => {
    const blockBack = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', blockBack);
    return () => window.removeEventListener('popstate', blockBack);
  }, []);

  // 진행 문구 & 프로그레스 바 애니메이션
  React.useEffect(() => {
    const stepInterval = setInterval(() => setCurrentStep((p) => (p + 1) % steps.length), 2000);
    const progressInterval = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + Math.random() * 12 + 6)), 300);
    return () => { clearInterval(stepInterval); clearInterval(progressInterval); };
  }, []);

  // 눈 깜빡임 카운트다운 후 패턴 전환
  React.useEffect(() => {
    if (phase !== 'exercise') return;
    if (blink <= 0) return;
    const t = setTimeout(() => setBlink((v) => v - 1), 800);
    return () => clearTimeout(t);
  }, [phase, blink]);

  // 패턴 순환 (수직 -> 수평 -> 8자 무빙 반복)
  React.useEffect(() => {
    if (phase !== 'exercise') return;
    const id = setInterval(() => {
      setPattern((p) => (p === 'vertical' ? 'horizontal' : p === 'horizontal' ? 'infinity' : 'vertical'));
    }, 5000);
    return () => clearInterval(id);
  }, [phase]);

  // 채점 API 호출 시작
  React.useEffect(() => {
    const submissions = (location.state?.submissions || []) as Submission[];
    if (!articleId || submissions.length === 0) {
      navigate('/', { replace: true });
      return;
    }
    // 0.7초 후 운동 단계로 전환
    const toExercise = setTimeout(() => setPhase('exercise'), 700);
    // 평가 시작
    const run = async () => {
      try {
        await evaluateArticle(articleId, { submissions });
      } catch (e) {
        // 실패해도 리포트로 전환(백엔드에서 결과 생성 완료 시 보려는 UX)
        console.error('채점 실패:', e);
      } finally {
        navigate(`/report/${articleId}`, { replace: true });
      }
    };
    run();
    return () => clearTimeout(toExercise);
  }, [articleId, location.state, navigate]);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', padding: '24px', background: '#0b0b0b', color: '#fff'
    }}>
      <style>{`
        .progress-bar { width: 320px; height: 8px; background: rgba(255,255,255,.15); border-radius: 4px; overflow: hidden; margin: 16px 0 28px; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #6EE7F9, #A78BFA); border-radius: 4px; transition: width .3s ease; }
        .arena { width: 280px; height: 180px; border-radius: 12px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.15); position: relative; overflow: hidden; }
        .ball { width: 18px; height: 18px; background: #fff; border-radius: 50%; position: absolute; left: calc(50% - 9px); top: calc(50% - 9px); }
        @keyframes move-vertical { 0% { transform: translate(-50%, -70px); } 50% { transform: translate(-50%, 70px); } 100% { transform: translate(-50%, -70px);} }
        @keyframes move-horizontal { 0% { transform: translate(-120px, -50%); } 50% { transform: translate(120px, -50%); } 100% { transform: translate(-120px, -50%);} }
        /* 8자 무빙 (대략적인 패스) */
        @keyframes move-infinity {
          0% { transform: translate(-80px, 0); }
          12% { transform: translate(-40px, -40px); }
          25% { transform: translate(0, 0); }
          37% { transform: translate(40px, 40px); }
          50% { transform: translate(80px, 0); }
          62% { transform: translate(40px, -40px); }
          75% { transform: translate(0, 0); }
          87% { transform: translate(-40px, 40px); }
          100% { transform: translate(-80px, 0); }
        }
      `}</style>

      {/* 상단 문구 */}
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <div className="h3" style={{ margin: 0, color: '#E5E7EB' }}>{steps[currentStep]}</div>
        <div className="p1" style={{ marginTop: 6, color: '#9CA3AF' }}>채점 완료 시 자동으로 결과 화면으로 이동합니다</div>
      </div>

      {/* 프로그레스 */}
      <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.min(progress, 100)}%` }} /></div>

      {/* 눈 건강 영역 */}
      <div className="arena" style={{ marginBottom: 16 }}>
        {phase === 'submitted' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D1D5DB' }}>
            제출이 완료되었습니다
          </div>
        )}
        {phase === 'exercise' && blink > 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
            <div className="p1" style={{ color: '#D1D5DB' }}>눈을 5번 깜빡여보세요</div>
            <div className="h2" style={{ color: '#FFFFFF' }}>{blink}</div>
          </div>
        )}
        {phase === 'exercise' && blink <= 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              className="ball"
              style={{
                transform: pattern === 'vertical' ? 'translate(-50%, -70px)' : pattern === 'horizontal' ? 'translate(-120px, -50%)' : 'translate(-80px, 0)',
                animation:
                  pattern === 'vertical'
                    ? 'move-vertical 2s ease-in-out infinite'
                    : pattern === 'horizontal'
                      ? 'move-horizontal 2s ease-in-out infinite'
                      : 'move-infinity 4s ease-in-out infinite'
              }}
            />
          </div>
        )}
      </div>

      {/* 하단 보조 문구 */}
      <div className="p2" style={{ color: '#9CA3AF' }}>검정색 배경의 흰 공을 눈으로 따라가 보세요</div>
    </div>
  );
};

export default EyesLoading;
