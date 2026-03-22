import React, { useState } from 'react';
import { validateApiKey } from '../utils/gemini';
import './ApiKeyScreen.css';

interface Props {
  onSubmit: (key: string) => void;
}

export const ApiKeyScreen: React.FC<Props> = ({ onSubmit }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateApiKey(key)) {
      setError('유효한 API 키를 입력해주세요.');
      return;
    }
    setError('');
    onSubmit(key.trim());
  };

  return (
    <div className="api-screen">
      <div className="api-card">
        <div className="api-icon">⚛</div>
        <h1 className="api-title">물리 힘 다이어그램 학습</h1>
        <p className="api-subtitle">
          AI가 힘 다이어그램을 생성하고, 물리 개념을 단계별로 학습합니다.
          <br />
          시작하려면 Google Gemini API 키를 입력해주세요.
        </p>

        <form onSubmit={handleSubmit} className="api-form">
          <div className="input-group">
            <label htmlFor="apikey">Gemini API Key</label>
            <div className="input-wrapper">
              <input
                id="apikey"
                type={showKey ? 'text' : 'password'}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="AIza..."
                autoComplete="off"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? '숨기기' : '보기'}
              </button>
            </div>
            {error && <p className="error-msg">{error}</p>}
          </div>

          <button type="submit" className="submit-btn" disabled={!key.trim()}>
            학습 시작하기 →
          </button>
        </form>

        <div className="api-info">
          <p>
            🔑 API 키는 브라우저 세션에만 저장되며 서버로 전송되지 않습니다.
          </p>
          <p>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google AI Studio에서 무료로 API 키 발급받기 →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
