import React, { useState } from 'react';
import { ApiKeyScreen } from './components/ApiKeyScreen';
import { ScenarioSelect } from './components/ScenarioSelect';
import { ProblemScreen } from './components/ProblemScreen';
import { Scenario } from './types';
import './App.css';

type AppState = 'api-key' | 'scenario-select' | 'problem';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('api-key');
  const [apiKey, setApiKey] = useState('');
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);

  const handleApiKey = (key: string) => {
    sessionStorage.setItem('gemini_api_key', key);
    setApiKey(key);
    setAppState('scenario-select');
  };

  const handleScenarioSelect = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setAppState('problem');
  };

  const handleComplete = (_score: number, _total: number) => {
    // score handled inside ProblemScreen
  };

  const handleBackToScenarios = () => {
    setSelectedScenario(null);
    setAppState('scenario-select');
  };

  const handleChangeKey = () => {
    sessionStorage.removeItem('gemini_api_key');
    setApiKey('');
    setAppState('api-key');
  };

  // Restore API key from session
  React.useEffect(() => {
    const saved = sessionStorage.getItem('gemini_api_key');
    if (saved) {
      setApiKey(saved);
      setAppState('scenario-select');
    }
  }, []);

  return (
    <div className="app">
      {appState === 'api-key' && (
        <ApiKeyScreen onSubmit={handleApiKey} />
      )}
      {appState === 'scenario-select' && (
        <ScenarioSelect
          onSelect={handleScenarioSelect}
          onChangeKey={handleChangeKey}
        />
      )}
      {appState === 'problem' && selectedScenario && (
        <ProblemScreen
          scenario={selectedScenario}
          apiKey={apiKey}
          onComplete={handleComplete}
          onBack={handleBackToScenarios}
        />
      )}
    </div>
  );
};

export default App;
