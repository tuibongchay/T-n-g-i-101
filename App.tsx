import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GameState } from './types';
import type { StorySegment, StoryHistoryItem } from './types';
import { getNextStorySegment } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import ChoiceButton from './components/ChoiceButton';
import GameEndScreen from './components/GameEndScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [storyHistory, setStoryHistory] = useState<StoryHistoryItem[]>([]);
  const [currentScene, setCurrentScene] = useState<StorySegment | null>(null);
  const [error, setError] = useState<string | null>(null);

  const gameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameContainerRef.current) {
      gameContainerRef.current.scrollTop = gameContainerRef.current.scrollHeight;
    }
  }, [storyHistory, currentScene]);

  const handleStartGame = useCallback(async () => {
    setGameState(GameState.LOADING);
    setError(null);
    setStoryHistory([]);
    try {
      const firstScene = await getNextStorySegment([]);
      setCurrentScene(firstScene);
      setGameState(GameState.PLAYING);
    } catch (err: any) {
      setError(err.message);
      setGameState(GameState.START);
    }
  }, []);

  const handleChoice = useCallback(async (choice: string) => {
    if (!currentScene) return;

    setGameState(GameState.LOADING);
    setError(null);

    const newHistory: StoryHistoryItem[] = [...storyHistory, { story: currentScene.story, choice }];
    setStoryHistory(newHistory);

    try {
      const nextScene = await getNextStorySegment(newHistory);
      setCurrentScene(nextScene);
      
      if (nextScene.outcome === 'win') {
        setGameState(GameState.WIN);
      } else if (nextScene.outcome === 'lose') {
        setGameState(GameState.LOSE);
      } else {
        setGameState(GameState.PLAYING);
      }
    } catch (err: any) {
      setError(err.message);
      // Revert state to before the failed choice
      setStoryHistory(storyHistory); 
      setGameState(GameState.PLAYING);
    }
  }, [currentScene, storyHistory]);
  
  const handleRestart = () => {
    setCurrentScene(null);
    setStoryHistory([]);
    setError(null);
    setGameState(GameState.START);
  };

  const renderContent = () => {
    if (gameState === GameState.START) {
      return (
        <div className="text-center p-8 bg-black/30 rounded-lg backdrop-blur-sm">
          <h1 className="text-5xl font-bold text-white mb-2">Tán Gái 101</h1>
          <p className="text-xl text-pink-300 mb-6">Chinh Phục Trái Tim Crush</p>
          <p className="text-gray-300 mb-8 max-w-md mx-auto">Bạn là ma mới lớp 10, ngày đầu đi học đã va phải crush. Liệu bạn có đủ bản lĩnh để cưa đổ nàng?</p>
          <button
            onClick={handleStartGame}
            className="bg-pink-500 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 hover:bg-pink-600 hover:scale-110 shadow-lg shadow-pink-500/30"
          >
            Bắt đầu phiêu lưu
          </button>
           {error && <p className="text-red-400 mt-4 animate-shake">{error}</p>}
        </div>
      );
    }

    if (gameState === GameState.WIN || gameState === GameState.LOSE) {
      return (
        <GameEndScreen 
          outcome={gameState}
          finalMessage={currentScene?.story || ''}
          onRestart={handleRestart}
        />
      );
    }

    return (
      <div className="w-full max-w-3xl mx-auto flex flex-col">
        <div ref={gameContainerRef} className="flex-grow overflow-y-auto pr-4 mb-6" style={{maxHeight: 'calc(100vh - 300px)'}}>
          {storyHistory.map((item, index) => (
            <div key={index} className="mb-6 animate-fade-in-up">
              <div className="bg-gray-800/60 p-4 rounded-lg mb-3">
                <p className="text-gray-200">{item.story}</p>
              </div>
              <div className="bg-pink-500/80 p-3 rounded-lg ml-auto max-w-xs text-right">
                <p className="text-white font-semibold">{item.choice}</p>
              </div>
            </div>
          ))}

          {currentScene && gameState !== GameState.LOADING && (
            <div className="bg-gray-800/60 p-4 rounded-lg animate-fade-in-up">
              <p className="text-gray-200">{currentScene.story}</p>
            </div>
          )}
        </div>
        
        {error && <p className="text-red-400 my-4 text-center animate-shake">{error}</p>}
        
        {gameState === GameState.LOADING ? (
          <LoadingSpinner />
        ) : (
          currentScene && (
            <div className="space-y-3 animate-fade-in">
              {currentScene.choices.map((choice, index) => (
                <ChoiceButton
                  key={index}
                  text={choice}
                  onClick={() => handleChoice(choice)}
                  // FIX: The comparison `gameState === GameState.LOADING` caused a TypeScript error
                  // because in this code branch, `gameState` is narrowed and can never be `LOADING`.
                  // The buttons are only rendered when not loading, so they should be enabled.
                  disabled={false}
                />
              ))}
            </div>
          )
        )}
      </div>
    );
  };
  
  return (
    <main 
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center bg-fixed" 
      style={{backgroundImage: `url('https://picsum.photos/seed/schoolyard/1920/1080')`}}
    >
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"></div>
      <div className="relative z-10 w-full max-w-3xl">
        {renderContent()}
      </div>
      <style>{`
        @keyframes animate-fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: animate-fade-in-up 0.5s ease-out forwards; }
        
        @keyframes animate-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: animate-fade-in 0.5s ease-out forwards; }
        
        @keyframes animate-shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake { animation: animate-shake 0.5s ease-in-out; }
      `}</style>
    </main>
  );
};

export default App;
