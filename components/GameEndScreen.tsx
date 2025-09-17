
import React from 'react';
import { GameState } from '../types';

interface GameEndScreenProps {
  outcome: GameState.WIN | GameState.LOSE;
  finalMessage: string;
  onRestart: () => void;
}

const GameEndScreen: React.FC<GameEndScreenProps> = ({ outcome, finalMessage, onRestart }) => {
  const isWin = outcome === GameState.WIN;
  const title = isWin ? "CHIẾN THẮNG RỰC RỠ!" : "THẤT BẠI TAN NÁT!";
  const bgColor = isWin ? "bg-green-500/20 border-green-500" : "bg-red-500/20 border-red-500";
  const textColor = isWin ? "text-green-300" : "text-red-300";
  const buttonColor = isWin ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600";

  return (
    <div className={`p-8 rounded-xl shadow-2xl text-center border ${bgColor} backdrop-blur-md animate-fade-in`}>
      <h2 className={`text-4xl font-bold mb-4 ${textColor}`}>{title}</h2>
      <p className="text-gray-200 text-lg mb-8">{finalMessage}</p>
      <button
        onClick={onRestart}
        className={`px-8 py-3 rounded-lg text-white font-bold transition-transform duration-200 hover:scale-105 ${buttonColor}`}
      >
        Chơi lại
      </button>
    </div>
  );
};

export default GameEndScreen;
