
import React from 'react';

interface ChoiceButtonProps {
  text: string;
  onClick: () => void;
  disabled: boolean;
}

const ChoiceButton: React.FC<ChoiceButtonProps> = ({ text, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full text-left p-4 bg-gray-700/50 backdrop-blur-sm border border-gray-600 rounded-lg text-white font-medium transition-all duration-300 ease-in-out hover:bg-pink-500/80 hover:border-pink-400 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700/50 disabled:hover:scale-100"
    >
      {text}
    </button>
  );
};

export default ChoiceButton;
