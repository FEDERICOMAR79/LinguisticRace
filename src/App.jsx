import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MainMenu from './components/MainMenu';
import Rules from './components/Rules';
import GameView from './components/GameView';
import './index.css';

function App() {
  const [screen, setScreen] = useState('loading');
  const [gameResult, setGameResult] = useState(null);

  const handleFinish = (data) => {
    setGameResult(data);
    setScreen('result');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'loading':
        return <LoadingScreen onStart={() => setScreen('menu')} />;
      case 'menu':
        return <MainMenu onNavigate={(target) => setScreen(target)} />;
      case 'rules':
        return <Rules onBack={() => setScreen('menu')} />;
      case 'tutorial':
        return (
          <div className="flex flex-col items-center justify-center p-8 min-h-screen">
            <div className="glass p-12 max-w-2xl w-full">
              <h2 className="text-3xl font-bold mb-4 neon-text-primary uppercase italic">TUTORIAL</h2>
              <p className="text-xl mb-8 font-medium italic">Type words quickly according to the directive card. Each letter has a value (Vowel=1, Consonant=2). Total weight determines your speed.</p>
              <button className="btn-primary w-full" onClick={() => setScreen('menu')}>GO BACK</button>
            </div>
          </div>
        );
      case 'game':
        return <GameView onFinish={handleFinish} />;
      case 'result':
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-black/80 backdrop-blur-lg min-h-screen">
          <h1 className={`text-6xl font-black mb-4 ${gameResult?.message === 'YOU WIN!' ? 'neon-text-primary' : 'text-danger'} italic`}>
            {gameResult?.message}
          </h1>
          <div className="glass p-8 mb-8 text-center min-w-[300px]">
            <div className="text-sm text-text-dim uppercase tracking-widest mb-2">Final Score</div>
            <div className="text-6xl font-black text-white">{gameResult?.score || 0}</div>
            <div className="text-xs text-primary mt-2 font-bold italic tracking-tighter">ENGINE PERFORMANCE: OPTIMAL</div>
          </div>
            <div className="flex gap-4">
              <button className="btn-primary" onClick={() => setScreen('game')}>RETRY</button>
              <button className="btn-outline" onClick={() => setScreen('menu')}>MENU</button>
            </div>
          </div>
        );
      default:
        return <LoadingScreen onStart={() => setScreen('menu')} />;
    }
  };

  return (
    <div className="App text-white selection:bg-primary selection:text-black">
      {renderScreen()}
    </div>
  );
}

export default App;
