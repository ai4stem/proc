import React from 'react';
import { Scenario } from '../types';
import { scenarios } from '../data/scenarios';
import './ScenarioSelect.css';

interface Props {
  onSelect: (scenario: Scenario) => void;
  onChangeKey: () => void;
}

const difficultyLabel: Record<string, { label: string; color: string }> = {
  easy: { label: '기초', color: '#22c55e' },
  medium: { label: '중급', color: '#f97316' },
  hard: { label: '심화', color: '#ef4444' },
};

const scenarioIcons: Record<string, string> = {
  'inclined-plane': '📐',
  'horizontal-rope': '🔗',
  'pulley': '⚙️',
  'free-fall': '🌊',
  'static-friction': '🧱',
};

export const ScenarioSelect: React.FC<Props> = ({ onSelect, onChangeKey }) => {
  return (
    <div className="scenario-screen">
      <header className="scenario-header">
        <div className="header-left">
          <span className="logo-icon">⚛</span>
          <div>
            <h1>물리 힘 다이어그램</h1>
            <p>학습할 상황을 선택하세요</p>
          </div>
        </div>
        <button className="change-key-btn" onClick={onChangeKey}>
          🔑 API 키 변경
        </button>
      </header>

      <div className="scenarios-grid">
        {scenarios.map((scenario, idx) => {
          const diff = difficultyLabel[scenario.difficulty];
          return (
            <button
              key={scenario.id}
              className="scenario-card"
              onClick={() => onSelect(scenario)}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="card-top">
                <span className="scenario-icon">{scenarioIcons[scenario.id] || '🔬'}</span>
                <span
                  className="difficulty-badge"
                  style={{ color: diff.color, borderColor: diff.color }}
                >
                  {diff.label}
                </span>
              </div>
              <h3 className="scenario-title">{scenario.title}</h3>
              <p className="scenario-desc">{scenario.description}</p>
              <div className="scenario-footer">
                <span className="force-count">힘 {scenario.forces.length}개</span>
                <span className="question-count">문제 {scenario.questions.length}개</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
