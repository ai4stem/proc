import React, { useEffect, useState } from 'react';
import { Scenario, Question } from '../types';
import { generatePhysicsDiagram } from '../utils/gemini';
import './ProblemScreen.css';

interface Props {
  scenario: Scenario;
  apiKey: string;
  onComplete: (score: number, total: number) => void;
  onBack: () => void;
}

type Phase = 'loading' | 'forces' | 'question' | 'feedback' | 'complete';

export const ProblemScreen: React.FC<Props> = ({ scenario, apiKey, onComplete, onBack }) => {
  const [phase, setPhase] = useState<Phase>('loading');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const currentQ: Question = scenario.questions[currentQIdx];

  useEffect(() => {
    let cancelled = false;
    const generate = async () => {
      try {
        const url = await generatePhysicsDiagram(apiKey, scenario.imagePrompt);
        if (!cancelled) {
          setImageUrl(url);
          setPhase('forces');
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : '이미지 생성 실패';
          setImageError(msg);
          setPhase('forces');
        }
      }
    };
    generate();
    return () => { cancelled = true; };
  }, [scenario, apiKey]);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === currentQ.correctIndex;
    setIsCorrect(correct);
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setWrongAttempts((w) => w + 1);
    }
    setPhase('feedback');
  };

  const handleNext = () => {
    if (currentQIdx + 1 >= scenario.questions.length) {
      const finalScore = isCorrect ? score : score;
      onComplete(finalScore, scenario.questions.length);
      setPhase('complete');
    } else {
      setCurrentQIdx((i) => i + 1);
      setSelected(null);
      setIsCorrect(null);
      setShowHint(false);
      setWrongAttempts(0);
      setPhase('question');
    }
  };

  const handleRetry = () => {
    setSelected(null);
    setIsCorrect(null);
    setPhase('question');
  };

  return (
    <div className="problem-screen">
      <div className="problem-sidebar">
        <button className="back-btn" onClick={onBack}>← 목록으로</button>
        <div className="sidebar-content">
          <h2 className="sidebar-title">{scenario.title}</h2>
          <p className="sidebar-desc">{scenario.description}</p>

          <div className="forces-section">
            <h3>작용하는 힘</h3>
            {scenario.forces.map((force) => (
              <div key={force.symbol} className="force-item">
                <span
                  className="force-dot"
                  style={{ background: force.color }}
                />
                <div>
                  <strong style={{ color: force.color }}>
                    {force.name} ({force.symbol})
                  </strong>
                  <p>{force.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="resultant-section">
            <h3>합력 분석</h3>
            <p>{scenario.resultantForce}</p>
          </div>

          <div className="action-reaction-section">
            <h3>작용-반작용 쌍</h3>
            {scenario.actionReactionPairs.map((pair, i) => (
              <div key={i} className="pair-item">
                <div className="pair-action">→ {pair.action}</div>
                <div className="pair-reaction">← {pair.reaction}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="problem-main">
        <div className="diagram-section">
          {phase === 'loading' ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>AI가 힘 다이어그램을 생성하고 있습니다...</p>
              <span className="loading-sub">Gemini 이미지 생성 모델 사용 중</span>
            </div>
          ) : imageError ? (
            <div className="error-state">
              <span>⚠️</span>
              <p>이미지 생성 실패: {imageError}</p>
              <span className="error-sub">아래 내용으로 학습을 계속합니다</span>
            </div>
          ) : imageUrl ? (
            <img src={imageUrl} alt="힘 다이어그램" className="diagram-img" />
          ) : null}
        </div>

        {(phase === 'forces' || phase === 'question' || phase === 'feedback') && (
          <div className="question-section">
            {phase === 'forces' && (
              <div className="forces-intro">
                <h3>위 다이어그램의 힘을 확인하세요</h3>
                <p>왼쪽 패널에서 각 힘의 의미를 확인한 후, 퀴즈를 시작하세요.</p>
                <button className="start-quiz-btn" onClick={() => setPhase('question')}>
                  퀴즈 시작하기 →
                </button>
              </div>
            )}

            {(phase === 'question' || phase === 'feedback') && (
              <>
                <div className="question-progress">
                  <span>문제 {currentQIdx + 1} / {scenario.questions.length}</span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${((currentQIdx) / scenario.questions.length) * 100}%` }}
                    />
                  </div>
                  <span className="score-display">점수: {score}</span>
                </div>

                <p className="question-text">{currentQ.text}</p>

                <div className="options-grid">
                  {currentQ.options.map((opt, idx) => {
                    let cls = 'option-btn';
                    if (selected !== null) {
                      if (idx === currentQ.correctIndex) cls += ' correct';
                      else if (idx === selected && !isCorrect) cls += ' wrong';
                    }
                    return (
                      <button
                        key={idx}
                        className={cls}
                        onClick={() => handleAnswer(idx)}
                        disabled={selected !== null}
                      >
                        <span className="option-label">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {phase === 'feedback' && (
                  <div className={`feedback-box ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                    <div className="feedback-icon">{isCorrect ? '🎉' : '❌'}</div>
                    <div className="feedback-content">
                      <strong>{isCorrect ? '정답입니다!' : '오답입니다.'}</strong>
                      <p>{currentQ.explanation}</p>
                    </div>
                    <div className="feedback-actions">
                      {!isCorrect && wrongAttempts < 2 && (
                        <button className="retry-btn" onClick={handleRetry}>
                          다시 도전
                        </button>
                      )}
                      {(!isCorrect && wrongAttempts >= 2 && !showHint) && (
                        <button className="hint-btn" onClick={() => setShowHint(true)}>
                          힌트 보기
                        </button>
                      )}
                      {showHint && (
                        <div className="hint-text">
                          💡 정답: {currentQ.options[currentQ.correctIndex]}
                        </div>
                      )}
                      <button className="next-btn" onClick={handleNext}>
                        {currentQIdx + 1 >= scenario.questions.length ? '결과 보기' : '다음 문제'} →
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {phase === 'complete' && (
          <div className="complete-section">
            <div className="complete-card">
              <div className="complete-icon">
                {score >= scenario.questions.length * 0.7 ? '🏆' : '📚'}
              </div>
              <h2>학습 완료!</h2>
              <div className="final-score">
                <span className="score-num">{score}</span>
                <span className="score-total">/ {scenario.questions.length}</span>
              </div>
              <p className="score-msg">
                {score === scenario.questions.length
                  ? '완벽합니다! 모든 문제를 맞혔습니다.'
                  : score >= scenario.questions.length * 0.7
                  ? '잘 했습니다! 조금 더 연습하면 완벽해질 거예요.'
                  : '다시 한번 도전해보세요. 복습이 필요합니다.'}
              </p>
              <div className="complete-actions">
                <button className="retry-scenario-btn" onClick={() => {
                  setPhase('loading');
                  setCurrentQIdx(0);
                  setScore(0);
                  setSelected(null);
                  setIsCorrect(null);
                  setImageUrl(null);
                  setImageError(null);
                  setWrongAttempts(0);
                  const reGenerate = async () => {
                    try {
                      const url = await generatePhysicsDiagram(apiKey, scenario.imagePrompt);
                      setImageUrl(url);
                      setPhase('forces');
                    } catch {
                      setPhase('forces');
                    }
                  };
                  reGenerate();
                }}>
                  다시 풀기
                </button>
                <button className="other-scenario-btn" onClick={onBack}>
                  다른 상황 선택
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
