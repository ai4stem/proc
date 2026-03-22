export type AppState = 'api-key' | 'scenario-select' | 'problem' | 'question' | 'result' | 'complete';

export interface Force {
  name: string;
  symbol: string;
  description: string;
  color: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  imagePrompt: string;
  forces: Force[];
  resultantForce: string;
  actionReactionPairs: { action: string; reaction: string }[];
  questions: Question[];
}

export interface AppProgress {
  currentScenario: Scenario | null;
  currentQuestionIndex: number;
  score: number;
  totalQuestions: number;
  generatedImageUrl: string | null;
  isImageLoading: boolean;
  wrongAttempts: number;
}
